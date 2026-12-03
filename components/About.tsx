import {
  ArrowRight,
  CoffeeIcon,
  HeartHandshake,
  Leaf,
  LucideMove,
  Spade,
} from "lucide-react";

const About = () => {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-espresso px-6 py-16 text-cream md:px-12"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-gold/40">
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1000"
            alt="Warm and cozy cafe interior"
            className="h-87.5 w-full object-cover md:h-105"
          />
        </div>

        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-gold">
            About Arbabians Cafe
          </p>

          <h2 className="mb-5 font-heading text-4xl font-bold leading-tight md:text-5xl">
            A Cozy Corner
            <br />
            for Great Times
          </h2>

          <p className="max-w-lg leading-8 text-cream/75">
            At Arbabians Cafe, we believe in good food, great coffee, and even
            better company. Whether you&apos;re here to work, study, or just
            relax — you'll always find a warm welcome.
          </p>

          <a
            href="#contact"
            className="mt-7 inline-block rounded-full bg-gold px-7 py-3 font-bold text-espresso hover:bg-cream duration-300"
          >
            <span className="flex gap-2">
              <p>Learn More</p>
              <ArrowRight />
            </span>
          </a>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-gold/20 pt-7">
            <div>
              <HeartHandshake className="text-gold" />
              <h3 className="mt-2 font-heading font-bold">Cozy</h3>
              <p className="text-xs text-cream/60">Relax & Unwind</p>
            </div>

            <div>
              <Spade className="text-gold" />
              <h3 className="mt-2 font-heading font-bold">Friendly</h3>
              <p className="text-xs text-cream/60">Always Welcome</p>
            </div>

            <div>
              <CoffeeIcon className="text-gold" />
              <h3 className="mt-2 font-heading font-bold">Quality</h3>
              <p className="text-xs text-cream/60">Fresh & Delicious</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
