export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: { url: string; hint: string }[];
  category: 'Dresses' | 'Tops' | 'Bottoms' | 'Outerwear' | 'Accessories';
  sizes: string[];
  colors: string[];
  material: string;
  care: string;
  rating: number;
  reviews: Review[];
  isNew?: boolean;
  popularity?: number; // for sorting
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}
