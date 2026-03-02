export enum ProductCategory {
  SKINCARE = 'Cuidado de la Piel',
  MAKEUP = 'Maquillaje',
  FRAGRANCE = 'Fragancias',
  BODY_CARE = 'Cuidado Corporal'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  image: string;
  benefits: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}