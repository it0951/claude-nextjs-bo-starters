export type ProductStatus = "active" | "inactive" | "outOfStock";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: ProductStatus;
  imageUrl: string;
  createdAt: string;
}
