
// Define order status types
export type OrderStatus = "shipped" | "preparing" | "canceled";

// Define Order interface
export interface Order {
  id: string;
  customer: string;
  product: string;
  date: string;
  price: number;
  status: OrderStatus;
}
