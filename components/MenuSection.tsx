"use client";

import { useState } from "react";
import { categories, MenuItem } from "@/data/menu";
import SectionHeading from "./SectionHeading";
import { useCart } from "@/context/CartContext";

const MenuSection = ({ items }: { items: MenuItem[] }) => {
  const [selectedCategory, setSelectedCategory] = useState("Pizza");
  const [search, setSearch] = useState(""); // 1. new state

  const { addToCart } = useCart();

  // 2. search the whole menu if there's text, otherwise use the category
  const query = search.trim().toLowerCase();
  const filteredItems = query
    ? items.filter((item) => item.name.toLowerCase().includes(query))
    : items.filter((item) => item.category === selectedCategory);

  return (
    <section id="menu" className="scroll-mt-18 bg-latte px-6 py-16 md:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Our Menu" title="Taste the Difference" />

        {/* 3. the search bar, between the heading and the tabs */}
        <div className="mx-auto mb-6 max-w-md">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search the menu..."
            className="w-full rounded-lg border border-ink/20 bg-page px-4 py-3 text-ink placeholder:text-ink/50 focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={`rounded-full border border-caramel px-5 py-2 transition ${
                selectedCategory === category.name
                  ? "bg-caramel text-cream"
                  : "text-ink hover:bg-caramel/20"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-xl bg-surface shadow-md"
            >
              <div className="h-40 bg-coffee">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-heading text-lg font-bold text-ink">
                    {item.name}
                  </h3>
                  <span className="shrink-0 whitespace-nowrap font-bold text-caramel">
                    Rs. {item.price}
                  </span>
                </div>
                <p className="mt-2 text-sm text-ink">{item.description}</p>
                <button
                  className="bg-gold text-espresso px-3 py-1 mt-2 rounded-2xl cursor-pointer hover:bg-caramel hover:text-cream duration-300"
                  onClick={() => addToCart(item)}
                >
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 4. message when nothing matches */}
        {filteredItems.length === 0 && (
          <p className="mt-10 text-center text-ink/70">
            {query ? (
              <>No items found for &quot;{search}&quot;.</>
            ) : (
              "No items in this category yet."
            )}
          </p>
        )}
      </div>
    </section>
  );
};

export default MenuSection;
