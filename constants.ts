import { Product, ProductCategory } from './types';

export const PROMOTER_PHONE_NUMBER = "15551234567"; // Replace with real number
export const CURRENCY_SYMBOL = "$";

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Humectante Anti-Edad TimeWise',
    description: 'Una crema lujosa que reduce la apariencia de líneas finas e hidrata por 24 horas.',
    price: 45.00,
    category: ProductCategory.SKINCARE,
    image: 'https://picsum.photos/400/400?random=1',
    benefits: ['Hidrata por 12 horas', 'Suaviza líneas finas', 'Acabado radiante']
  },
  {
    id: '2',
    name: 'Labial Mate Terciopelo - Rojo Pasión',
    description: 'Color intenso y rico con un acabado mate suave que se mantiene cómodo todo el día.',
    price: 22.00,
    category: ProductCategory.MAKEUP,
    image: 'https://picsum.photos/400/400?random=2',
    benefits: ['Larga duración', 'No reseca', 'Altamente pigmentado']
  },
  {
    id: '3',
    name: 'Base Luminosa FPS 15',
    description: 'Cobertura construible que unifica el tono de la piel y proporciona un brillo natural.',
    price: 28.00,
    category: ProductCategory.MAKEUP,
    image: 'https://picsum.photos/400/400?random=3',
    benefits: ['Libre de aceite', 'Protección FPS 15', 'Ideal para piel sensible']
  },
  {
    id: '4',
    name: 'Midnight Bloom Eau de Parfum',
    description: 'Una mezcla encantadora de jazmín, bayas oscuras y orquídea de vainilla.',
    price: 65.00,
    category: ProductCategory.FRAGRANCE,
    image: 'https://picsum.photos/400/400?random=4',
    benefits: ['Aroma duradero', 'Frasco elegante', 'Notas floral-orientales']
  },
  {
    id: '5',
    name: 'Suero Minimizador de Poros',
    description: 'Minimiza la apariencia de los poros y mejora la textura de la piel inmediatamente.',
    price: 38.00,
    category: ProductCategory.SKINCARE,
    image: 'https://picsum.photos/400/400?random=5',
    benefits: ['Cierra poros', 'Textura sedosa', 'Absorbe grasa']
  },
  {
    id: '6',
    name: 'Exfoliante de Karité Satin Hands',
    description: 'Exfolia y suaviza las manos, dejándolas tersas y renovadas.',
    price: 18.00,
    category: ProductCategory.BODY_CARE,
    image: 'https://picsum.photos/400/400?random=6',
    benefits: ['Con manteca de karité', 'Exfoliación suave', 'Suavidad instantánea']
  },
  {
    id: '7',
    name: 'Máscara Voluminizadora Lash Love',
    description: 'Maximiza el volumen de las pestañas hasta un 200% sin grumos.',
    price: 20.00,
    category: ProductCategory.MAKEUP,
    image: 'https://picsum.photos/400/400?random=7',
    benefits: ['Resistente al agua', 'Separa pestañas', 'Pigmento negro profundo']
  },
  {
    id: '8',
    name: 'Parches de Hidrogel para Ojos',
    description: 'Parches refrescantes para calmar la hinchazón e iluminar el área de los ojos.',
    price: 40.00,
    category: ProductCategory.SKINCARE,
    image: 'https://picsum.photos/400/400?random=8',
    benefits: ['Reduce hinchazón', 'Hidratación instantánea', 'Extractos de frutas']
  }
];