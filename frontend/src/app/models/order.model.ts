export interface Order {
  _id: string;
  items: { name: string; price: number; qty: number }[];
  total: number;
  status: string;
  createdAt: string;
}
