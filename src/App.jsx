import Navbar from "./components/sections/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import FeaturedDishes from "./components/sections/FeaturedDishes";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import MenuSection from "./components/sections/MenuSection";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <FeaturedDishes />
      <WhyChooseUs />
      <MenuSection />
    </>
  );
}
export default App;