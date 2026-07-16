/*
  Catálogo de Archivo Poético.
  Para agregar un libro nuevo, copia un bloque { ... } y completa sus datos.
  Campos:
    id         identificador único, sin espacios (usa guiones)
    titulo     título de la obra
    autor      nombre del autor o "Selección de ..." si es antología
    anio       año de publicación (texto)
    editorial  editorial o casa que publicó la obra (opcional, "" si no aplica)
    tema       usado por el filtro de tema
    coleccion  usado por el filtro de colección (opcional, "" si no aplica)
    ficha      breve ficha bibliográfica o descripción (opcional, "" si no aplica)
    derechos   estatus de derechos, se muestra en letra pequeña (opcional)
    portada    ruta a la imagen de portada, dentro de covers/
    pdf        ruta al PDF, dentro de pdfs/
*/

const BOOKS = [
  {
    id: "poesia-mexicana-siglo-xx",
    titulo: "La poesía mexicana del siglo XX (Antología)",
    autor: "Selección, notas y resumen cronológico de Carlos Monsiváis",
    anio: "1966",
    editorial: "Empresas Editoriales",
    tema: "Poesía",
    coleccion: "Antologías",
    ficha: "Antología panorámica de la poesía mexicana del siglo XX, con selección, notas críticas y un resumen cronológico elaborados por Carlos Monsiváis.",
    derechos: "Verificar estatus de derechos antes de su libre distribución",
    portada: "covers/poesia-mexicana-siglo-xx.png",
    pdf: "pdfs/poesia-mexicana-siglo-xx.pdf"
  }
];
