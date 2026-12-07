import { favoriteIds, MenuItem } from "@/data/menu";
import SectionHeading from "./SectionHeading";
import { HeartHandshake, LucideCoffee } from "lucide-react";

const Favorites = ({ items }: { items: MenuItem[] }) => {
  const favorites = items.filter((item) => favoriteIds.includes(item.id));
  return (
    <section
      id="favorites"
      className="scroll-mt-24 bg-cream px-6 py-16 md:px-12"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <SectionHeading eyebrow="Menu Highlights" title="Our Favorites" />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {favorites.map((item) => (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-xl bg-coffee text-center text-cream shadow-lg"
              >
                <img
                  src={item.image ?? undefined}
                  alt={item.name}
                  className="h-44 w-full object-cover transition duration-500 hover:scale-105"
                />

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-heading text-lg font-bold">
                    {item.name}
                  </h3>
                  <p className="mt-auto pt-2 text-sm text-gold">
                    Rs. {item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          id="hours"
          className="scroll-mt-24 flex flex-col justify-center lg:border-l lg:border-caramel/40 lg:pl-12"
        >
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.35em] text-caramel">
            Opening Hours
          </p>

          <h2 className="mb-8 font-heading text-3xl font-bold text-espresso md:text-4xl">
            Visit Us Anytime
          </h2>

          <div className="space-y-5 text-sm text-coffee">
            <div className="flex items-center justify-between gap-3">
              <span className="font-bold">Mon – Thu</span>
              <span>8:00 AM – 11:00 PM</span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="font-bold">Fri – Sat</span>
              <span>8:00 AM – 12:00 AM</span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="font-bold">Sunday</span>
              <span>9:00 AM – 11:00 PM</span>
            </div>
          </div>

          <div className="mt-9 rounded-xl bg-coffee p-5 text-center text-gold shadow-lg">
            <LucideCoffee className="mx-auto" />
            <p className="mt-2 font-heading text-lg">
              Good food is always
              <br />
              <span className="inline-flex gap-2">
                a good idea!
                <HeartHandshake />
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Favorites;
