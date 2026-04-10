export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface Order {
  id: string;
  customerName: string;
  productName: string;
  amount: number;
  status: OrderStatus;
  createdAt: string;
}
