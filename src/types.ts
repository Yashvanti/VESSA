export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  images?: string[];
  category: string;
  tag?: string;
  colors?: ProductColor[];
  description?: string;
  details?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  count: number;
}
