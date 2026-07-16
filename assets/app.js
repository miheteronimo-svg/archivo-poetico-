(function () {
  const catalog = document.getElementById('catalog');
  const emptyState = document.getElementById('empty-state');
  const resultCount = document.getElementById('result-count');
  const searchInput = document.getElementById('search-input');
  const temaSelect = document.getElementById('tema-select');
  const coleccionSelect = document.getElementById('coleccion-select');

  function poblarFiltro(select, valores, etiquetaTodos) {
    const unicos = Array.from(new Set(valores.filter(Boolean))).sort((a, b) =>
      a.localeCompare(b, 'es')
    );
    select.innerHTML =
      '<option value="">' + etiquetaTodos + '</option>' +
      unicos.map((v) => '<option value="' + v + '">' + v + '</option>').join('');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function crearTarjeta(libro) {
    const card = document.createElement('article');
    card.className = 'card';

    const fichaHtml = libro.ficha
      ? '<details><summary>Ficha bibliográfica</summary>' +
        '<p class="card-ficha">' + escapeHtml(libro.ficha) + '</p>' +
        (libro.derechos
          ? '<p class="card-bib">' + escapeHtml(libro.derechos) + '</p>'
          : '') +
        '</details>'
      : '';

    card.innerHTML =
      '<a class="cover-link" href="' + libro.pdf + '" target="_blank" rel="noopener" ' +
      'aria-label="Abrir PDF: ' + escapeHtml(libro.titulo) + '">' +
      '<img src="' + libro.portada + '" alt="Portada de ' + escapeHtml(libro.titulo) + '" loading="lazy" />' +
      '<span class="pdf-tag">PDF</span>' +
      '</a>' +
      '<h3 class="card-title"><a href="' + libro.pdf + '" target="_blank" rel="noopener">' +
      escapeHtml(libro.titulo) + '</a></h3>' +
      '<p class="card-author">' + escapeHtml(libro.autor) + '</p>' +
      fichaHtml;

    return card;
  }

  function render() {
    const q = searchInput.value.trim().toLowerCase();
    const tema = temaSelect.value;
    const coleccion = coleccionSelect.value;

    const filtrados = BOOKS.filter((libro) => {
      const coincideTexto =
        !q ||
        libro.titulo.toLowerCase().includes(q) ||
        libro.autor.toLowerCase().includes(q) ||
        (libro.tema && libro.tema.toLowerCase().includes(q));
      const coincideTema = !tema || libro.tema === tema;
      const coincideColeccion = !coleccion || libro.coleccion === coleccion;
      return coincideTexto && coincideTema && coincideColeccion;
    });

    catalog.innerHTML = '';
    filtrados.forEach((libro) => catalog.appendChild(crearTarjeta(libro)));

    emptyState.style.display = filtrados.length ? 'none' : 'block';
    resultCount.textContent =
      filtrados.length + (filtrados.length === 1 ? ' obra' : ' obras') + ' en el archivo';
  }

  poblarFiltro(temaSelect, BOOKS.map((b) => b.tema), 'Todos los temas');
  poblarFiltro(coleccionSelect, BOOKS.map((b) => b.coleccion), 'Todas las colecciones');

  searchInput.addEventListener('input', render);
  temaSelect.addEventListener('change', render);
  coleccionSelect.addEventListener('change', render);

  render();
})();
