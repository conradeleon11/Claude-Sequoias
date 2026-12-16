// Lee todos los archivos .md de src/content/diario/ y los ordena del más nuevo al más viejo.
// Para agregar una entrada nueva: crear un archivo .md en esa carpeta (ver la entrada de ejemplo).
const modulos = import.meta.glob('../content/diario/*.md', { eager: true });

export const entradas = Object.entries(modulos)
  .map(([ruta, modulo]) => ({
    slug: ruta.split('/').pop().replace(/\.md$/, ''),
    ...modulo.frontmatter,
    Content: modulo.Content,
  }))
  .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

export function fechaLinda(fecha) {
  return new Date(fecha).toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
