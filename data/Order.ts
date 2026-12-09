import { CartItem } from "@/context/CartContext";

export type Order = {
  customer: {
    name: string;
    phone: string;
    address: string;
    area: string;
    notes: string;
  };
  paymentMethod: string;
  transaction: string | null;
  items: CartItem[];
  total: number;
};

export type OrderRow = {
  id: number;
  created_at: string;
  customer_name: string;
  customer_phone: string;
  address: string;
  area: string;
  notes: string | null;
  payment_method: string;
  transaction_id: string | null;
  is_paid: boolean;
  status: string;
  total: number;
  items: CartItem[];
};
