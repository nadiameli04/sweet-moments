/**
 * Catálogo de productos de ejemplo para Sweet Moments.
 * Organizado por categorías: Pasteles, Cupcakes, Brownies, Cheesecakes y Galletas.
 */

export const CATEGORIES = [
  'Todos',
  'Pasteles',
  'Cupcakes',
  'Brownies',
  'Cheesecakes',
  'Galletas',
];

export const PRODUCTS = [
  {
    id: 'pastel-fresa',
    name: 'Pastel de Fresas con Crema',
    category: 'Pasteles',
    price: 34.0,
    featured: true,
    servings: '10 - 12 porciones',
    description:
      'Suave bizcocho de vainilla relleno de crema batida artesanal y fresas frescas de temporada, cubierto con betún rosa pastel.',
    image: '/images/pastel-fresa.jpg',
  },
  {
    id: 'pastel-red-velvet',
    name: 'Pastel Red Velvet Artesanal',
    category: 'Pasteles',
    price: 38.0,
    featured: false,
    servings: '10 - 12 porciones',
    description:
      'Clásico bizcocho aterciopelado con un sutil toque de cacao y generosas capas de frosting cremoso de queso crema.',
    image: '/images/pastel-red-velvet.jpg',
  },
  {
    id: 'cupcake-vainilla',
    name: 'Cupcakes de Vainilla y Frambuesa',
    category: 'Cupcakes',
    price: 15.5,
    featured: true,
    servings: 'Caja con 4 piezas',
    description:
      'Esponjosos cupcakes de vainilla natural coronados con crema de mantequilla de frambuesa y fruta fresca.',
    image: '/images/cupcake-vainilla.jpg',
  },
  {
    id: 'cupcake-chocolate',
    name: 'Cupcakes de Chocolate y Caramelo',
    category: 'Cupcakes',
    price: 16.5,
    featured: false,
    servings: 'Caja con 4 piezas',
    description:
      'Intenso bizcocho de cacao oscuro con espiral de crema de moka suave y delicado baño de caramelo dorado.',
    image: '/images/cupcake-chocolate.jpg',
  },
  {
    id: 'brownie-nuez',
    name: 'Brownie de Chocolate Belga y Nuez',
    category: 'Brownies',
    price: 14.0,
    featured: true,
    servings: 'Caja con 4 piezas',
    description:
      'Textura húmeda y fundente elaborada con chocolate semiamargo belga y trozos crujientes de nuez tostada.',
    image: '/images/brownie-nuez.jpg',
  },
  {
    id: 'brownie-caramelo',
    name: 'Brownie con Caramelo Salado',
    category: 'Brownies',
    price: 15.0,
    featured: false,
    servings: 'Caja con 4 piezas',
    description:
      'Cuadros tibios de brownie oscuro cubiertos con salsa de caramelo artesanal y delicadas escamas de sal de mar.',
    image: '/images/brownie-caramelo.jpg',
  },
  {
    id: 'cheesecake-frutos',
    name: 'Cheesecake de Frutos Rojos',
    category: 'Cheesecakes',
    price: 32.0,
    featured: true,
    servings: '8 - 10 porciones',
    description:
      'Tarta horneada ultra cremosa sobre base crujiente de galleta, terminada con compota casera de frutos rojos.',
    image: '/images/cheesecake-frutos.jpg',
  },
  {
    id: 'cheesecake-dulce',
    name: 'Cheesecake de Dulce de Leche',
    category: 'Cheesecakes',
    price: 33.5,
    featured: false,
    servings: '8 - 10 porciones',
    description:
      'Cremoso cheesecake de vainilla con remolino de dulce de leche artesanal y crumble dorado de mantequilla.',
    image: '/images/cheesecake-dulce.jpg',
  },
  {
    id: 'galletas-chips',
    name: 'Galletas con Chispas de Chocolate',
    category: 'Galletas',
    price: 12.0,
    featured: false,
    servings: 'Caja con 6 piezas',
    description:
      'Horneadas cada mañana: bordes dorados, centro suave y generosos trozos de chocolate semiamargo derretido.',
    image: '/images/galletas-chips.jpg',
  },
  {
    id: 'galletas-almendra',
    name: 'Galletas de Mantequilla y Almendra',
    category: 'Galletas',
    price: 13.0,
    featured: false,
    servings: 'Caja con 8 piezas',
    description:
      'Delicadas galletas artesanales de mantequilla francesa, láminas de almendra tostada y un toque de azúcar glass.',
    image: '/images/galletas-almendra.jpg',
  },
];
