// Datos generales del sitio. Todo lo que cambia seguido vive acá.

export const sitio = {
  nombre: 'Sequoias',
  bajada: 'Cerámica hecha a mano en Buenos Aires',
  instagram: 'https://www.instagram.com/sequoias.ceramica/',
  instagramUsuario: '@sequoias.ceramica',
  // Email de contacto: dejar null hasta tener uno. Cuando Vir lo defina, escribirlo acá
  // (por ejemplo 'hola@tudominio.com') y aparece solo en la página de contacto.
  email: null,
  // El número NO se muestra en pantalla; solo se usa en el enlace del botón.
  whatsappNumero: '5491164186004',
};

export function whatsappLink(mensaje = 'Hola Vir, vi tu sitio y quería consultarte por tus piezas.') {
  return `https://wa.me/${sitio.whatsappNumero}?text=${encodeURIComponent(mensaje)}`;
}

// PIEZAS DE PRUEBA.
// Las fotos son temporales (bajadas de Instagram) y los textos son solo descripciones
// de lo que se ve. Vir tiene que completar nombre, medidas, arcilla, esmalte y
// si es "unica" o "repetible". No inventar datos acá.
export const piezas = [
  {
    slug: 'taza-pinos',
    nombre: 'Taza con pinos',
    foto: '/fotos-temp/taza-pinos.jpg',
    resumen: 'Taza de arcilla roja con pinos grabados a mano.',
    descripcion:
      'Taza de arcilla roja con dos pinos grabados a mano, en tonos verdes y celestes. [Vir: completar medidas, esmalte y cuidados.]',
    enStock: true,
    tipo: null, // 'unica' | 'repetible'
  },
  {
    slug: 'cuenco-grabado',
    nombre: 'Cuenco grabado',
    foto: '/fotos-temp/cuenco.webp',
    resumen: 'Cuenco con guardas grabadas y esmalte color arena.',
    descripcion:
      'Cuenco con guardas y puntos grabados alrededor, esmalte color arena y borde con detalles rojizos. [Vir: completar medidas, arcilla y cuidados.]',
    enStock: true,
    tipo: null,
  },
  {
    slug: 'taza-rayas',
    nombre: 'Taza con rayas',
    foto: '/fotos-temp/taza-rayas.jpg',
    resumen: 'Taza de arcilla con rayas verticales celestes.',
    descripcion:
      'Taza con rayas verticales en tonos celestes sobre arcilla clara, con tres patitas en la base. [Vir: completar medidas, esmalte y cuidados.]',
    enStock: false,
    tipo: null,
  },
  {
    slug: 'plato-grabado',
    nombre: 'Plato grabado',
    foto: '/fotos-temp/plato.webp',
    resumen: 'Plato de arcilla roja con un dibujo grabado.',
    descripcion:
      'Plato de arcilla roja con un dibujo grabado a mano en el centro, rodeado de hojas. [Vir: completar medidas y cuidados.]',
    enStock: true,
    tipo: null,
  },
];

// Prefija la ruta base del sitio (por ejemplo /Sequoias en GitHub Pages).
export const ruta = (p) => import.meta.env.BASE_URL.replace(/\/$/, '') + p;
