import Navbar from "./components/sections/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import FeaturedDishes from "./components/sections/FeaturedDishes";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import MenuSection from "./components/sections/MenuSection";
import GallerySection from "./components/sections/GallerySection";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <FeaturedDishes />
      <WhyChooseUs />
      <MenuSection />
      <GallerySection />
    </>
  );
}
export default App;