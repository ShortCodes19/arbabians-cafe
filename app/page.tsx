import About from "@/components/About";
import Categories from "@/components/Categories";
import Favorites from "@/components/Favorites";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <main>
      <Hero />
      <Categories />
      <MenuSection />
      <About />
      <Favorites />
      <Footer />
    </main>
  );
};

export default Home;
