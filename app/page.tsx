import About from "@/components/About";
import Categories from "@/components/Categories";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Suspense } from "react";
import MenuSectionLoader from "@/components/MenuSectionLoader";
import { FavoritesLoader } from "@/components/FavoritesLoader";
import FeedbackButton from "@/components/FeedbackButton";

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
      <FeedbackButton />
    </main>
  );
};

export default Home;
