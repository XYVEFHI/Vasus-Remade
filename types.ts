export enum PageView {
  HOME = 'HOME',
  PRODUCTS = 'PRODUCTS',
  ABOUT = 'ABOUT',
  CONTACT = 'CONTACT',
}

export type Language = 'en' | 'hi' | 'ml' | 'mr' | 'bn' | 'kn' | 'pa' | 'te' | 'ta' | 'gu' | 'bho' | 'or';

export interface ProductSpecs {
  material: string;
  operatingTemp: string;
  frictionCoefficient: string;
  dimensions?: string;
  wearRate?: string;
  weight?: string;
  [key: string]: string | undefined;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  images: string[];
  features: string[];
  price: number;
  specs: ProductSpecs;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}