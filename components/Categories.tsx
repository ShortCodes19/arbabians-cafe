import { categories } from "@/data/menu";
import SectionHeading from "./SectionHeading";
import { Pizza } from "lucide-react";

const Categories = () => {
  return (
    <section id="categories" className="bg-surface px-6 py-16 md:px-12 mt-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Menu Categories"
          title="Something for Everyone"
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => (
            <a
              href="#menu"
              key={category.name}
              className="group relative h-52 overflow-hidden rounded-xl bg-coffee shadow-lg"
            >
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-linear-to-t from-espresso via-espresso/30 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-3 text-center text-white">
                <h3 className="font-heading text-lg font-bold">
                  {category.name}
                </h3>
                <p className="text-xs text-cream/80">{category.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
