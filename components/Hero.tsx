import Navbar from "./Navbar";

const Hero = () => {
  return (
    <section
      className="relative flex min-h-170.5 items-center bg-cover bg-center px-6 pb-16 pt-36 text-cream md:min-h-180 md:px-16"
      style={{
        backgroundImage: `
          linear-gradient(90deg, rgba(43,22,13,0.95), rgba(43,22,13,0.65) 55%, rgba(43,22,13,0.15)),
          url('https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=2000')
        `,
      }}
    >
      <Navbar />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="max-w-2xl">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.4em] text-gold">
            Coffee · Food · Good Mood
          </p>

          <h1 className="font-heading text-6xl font-bold leading-[0.95] md:text-8xl">
            Arbabians
            <br />
            Cafe
          </h1>

          <p className="mb-9 mt-7 max-w-md text-lg leading-8 text-cream/90 md:text-xl">
            More than just coffee —
            <br />
            it's a cozy place to be.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#menu"
              className="rounded-full bg-gold px-7 py-4 font-bold text-espresso transition hover:bg-cream"
            >
              Explore Menu →
            </a>

            <a
              href="#hours"
              className="rounded-full border border-gold px-7 py-4 font-semibold transition hover:bg-gold hover:text-espresso"
            >
              ◷ Our Hours
            </a>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-16 right-12 hidden rotate-[-8deg] font-accent text-6xl leading-tight text-gold lg:block">
        Good
        <br />
        Vibes
        <br />
        Only
      </div>
    </section>
  );
};

export default Hero;
