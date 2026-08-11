import Navbar from "./components/sections/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import FeaturedDishes from "./components/sections/FeaturedDishes";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import MenuSection from "./components/sections/MenuSection";
import GallerySection from "./components/sections/GallerySection";
import ContactSection from "./components/sections/ContactSection";
import Footer from "./components/sections/Footer";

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
      <ContactSection />
      <Footer />
    </>
  );
}
export default App;