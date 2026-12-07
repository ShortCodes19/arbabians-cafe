import About from "@/components/About";
import Categories from "@/components/Categories";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Suspense } from "react";
import MenuSectionLoader from "@/components/MenuSectionLoader";
import { FavoritesLoader } from "@/components/FavoritesLoader";

const Home = () => {
  return (
    <main>
      <Hero />
      <Categories />
      <Suspense fallback={<div className="min-h-96" />}>
        <MenuSectionLoader />
      </Suspense>
      <About />
      <Suspense fallback={<div className="min-h-96" />}>
        <FavoritesLoader />
      </Suspense>
      <Footer />
    </main>
  );
};

export default Home;
