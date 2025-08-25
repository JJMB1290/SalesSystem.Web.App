export interface Product {
  productId: number;
  code: string;
  description: string;
  price: number;
  stock: number;
  image?: string;
}