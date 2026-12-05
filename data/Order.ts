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
