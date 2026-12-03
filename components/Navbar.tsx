"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-espresso/90 px-5 py-5 md:px-12 md:backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <a href="#" className="font-heading text-xl font-bold text-cream">
          Arbabians Cafe
        </a>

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

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`relative z-60 md:hidden cursor-pointer  ${isOpen ? "text-cream" : ""}`}
          aria-label="Toggle menu"
        >
          {isOpen ? <X /> : <Menu />}
        </button>

        <div
          className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-espresso transition-[clip-path] duration-500 md:hidden ${isOpen ? "[clip-path:circle(150%_at_calc(100%-1.75rem)_2rem)]" : "pointer-events-none [clip-path:circle(0px_at_calc(100%-1.75rem)_2rem)]"}`}
        >
          <a
            href="#"
            className="text-gold text-3xl hover:text-cream duration-300"
            onClick={() => setIsOpen(false)}
          >
            Home
          </a>
          <a
            href="#menu"
            className="text-gold text-3xl hover:text-cream duration-300"
            onClick={() => setIsOpen(false)}
          >
            Menu
          </a>
          <a
            href="#about"
            className="text-gold text-3xl hover:text-cream duration-300"
            onClick={() => setIsOpen(false)}
          >
            About
          </a>
          <a
            href="#gallery"
            className="text-gold text-3xl hover:text-cream duration-300"
            onClick={() => setIsOpen(false)}
          >
            Gallery
          </a>
          <a
            href="#hours"
            className="text-gold text-3xl hover:text-cream duration-300"
            onClick={() => setIsOpen(false)}
          >
            Hours
          </a>
          <a
            href="#contact"
            className="text-gold text-3xl hover:text-cream duration-300"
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
