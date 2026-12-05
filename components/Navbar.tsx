"use client";

import { useCart } from "@/context/CartContext";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { FaCartShopping } from "react-icons/fa6";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cart } = useCart();

  const cartCount = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  return (
    <nav className="fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-espresso/90 px-5 py-5 md:px-12 md:backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <a href="#" className="font-heading text-xl font-bold text-cream">
          Arbabians Cafe
        </a>

        {/* right side: links + cart + burger */}
        <div className="flex items-center gap-5 md:gap-8">
          <div className="hidden items-center gap-8 text-sm text-cream md:flex">
            <a href="#" className="text-gold">
              Home
            </a>
            <a href="#menu" className="transition hover:text-gold">
              Menu
            </a>
            <a href="#about" className="transition hover:text-gold">
              About
            </a>
            <a href="#gallery" className="transition hover:text-gold">
              Gallery
            </a>
            <a href="#hours" className="transition hover:text-gold">
              Hours
            </a>
            <a href="#contact" className="transition hover:text-gold">
              Contact
            </a>
            <a
              href="#hours"
              className="rounded-full bg-gold px-5 py-3 text-sm font-bold text-espresso transition hover:bg-cream"
            >
              Visit Us →
            </a>
          </div>

          <Link href="/order" className="relative" aria-label="View cart">
            <FaCartShopping size={24} className="text-gold" />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-cream text-xs font-semibold text-red-500">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`relative z-60 cursor-pointer md:hidden ${isOpen ? "text-cream" : ""}`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* mobile fullscreen menu (fixed, so it doesn't affect the layout) */}
        <div
          className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-espresso transition-[clip-path] duration-500 md:hidden ${isOpen ? "[clip-path:circle(150%_at_calc(100%-1.75rem)_2rem)]" : "pointer-events-none [clip-path:circle(0px_at_calc(100%-1.75rem)_2rem)]"}`}
        >
          <a
            href="#"
            className="text-3xl text-gold duration-300 hover:text-cream"
            onClick={() => setIsOpen(false)}
          >
            Home
          </a>
          <a
            href="#menu"
            className="text-3xl text-gold duration-300 hover:text-cream"
            onClick={() => setIsOpen(false)}
          >
            Menu
          </a>
          <a
            href="#about"
            className="text-3xl text-gold duration-300 hover:text-cream"
            onClick={() => setIsOpen(false)}
          >
            About
          </a>
          <a
            href="#gallery"
            className="text-3xl text-gold duration-300 hover:text-cream"
            onClick={() => setIsOpen(false)}
          >
            Gallery
          </a>
          <a
            href="#hours"
            className="text-3xl text-gold duration-300 hover:text-cream"
            onClick={() => setIsOpen(false)}
          >
            Hours
          </a>
          <a
            href="#contact"
            className="text-3xl text-gold duration-300 hover:text-cream"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>
          <a
            href="#hours"
            className="rounded-full bg-gold px-5 py-3 text-sm font-bold text-espresso transition hover:bg-cream"
            onClick={() => setIsOpen(false)}
          >
            Visit Us →
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
