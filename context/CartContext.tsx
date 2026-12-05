"use client";

import { MenuItem } from "@/data/menu";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

export type CartItem = {
  menu: MenuItem;
  quantity: number;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (menu: MenuItem) => void;
  removeItem: (menu: MenuItem) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart, loaded]);

  const addToCart = (menu: MenuItem) => {
    const existing = cart.find((item) => item.menu.id === menu.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.menu.id === menu.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { menu, quantity: 1 }]);
    }
  };

  const removeItem = (menu: MenuItem) => {
    setCart(cart.filter((item) => item.menu.id !== menu.id));
  };

  const clearCart = () => {
    setCart([]);
  };
  return (
    <CartContext.Provider value={{ cart, addToCart, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartContext");
  }
  return context;
};
