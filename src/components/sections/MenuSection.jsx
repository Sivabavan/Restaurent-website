import { useState } from "react";
import Container from "../common/Container";
import FoodCard from "../common/FoodCard";
import menuData from "../../data/menuData";

function MenuSection() {
  // State
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  // Categories
const categories = [
  "All",
  ...new Set(menuData.map((item) => item.category)),
];

  // Filter Menu
 const filteredMenu = menuData.filter((item) => {
  const matchesCategory =
    selectedCategory === "All" ||
    item.category === selectedCategory;

  const matchesSearch =
    item.name.toLowerCase().includes(searchTerm.toLowerCase());

  return matchesCategory && matchesSearch;
});

  return (
    <section className="py-24 bg-gray-50">
      <Container>
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-red-600 font-semibold uppercase tracking-widest">
            Our Menu
          </p>

          <h2 className="text-5xl font-bold mt-4 mb-4">
            Explore Our Delicious Menu
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose your favorite category and discover our delicious dishes.
          </p>
        </div>

        <div className="max-w-xl mx-auto mb-8">
  <input
    type="text"
    placeholder="Search dishes..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="w-full px-6 py-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
  />
</div>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition duration-300 ${
                selectedCategory === category
                  ? "bg-red-600 text-white"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-red-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Cards */}
        {filteredMenu.length > 0 ? (
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    {filteredMenu.map((dish) => (
      <FoodCard
        key={dish.id}
        name={dish.name}
        description={dish.description}
        price={dish.price}
        image={dish.image}
      />
    ))}
  </div>
) : (
  <div className="text-center py-16">
    <p className="text-xl font-semibold text-gray-600">
      No matching dishes
    </p>

    <p className="text-gray-500 mt-2">
      Try searching for another dish or selecting a different category.
    </p>
  </div>
)}
      </Container>
    </section>
  );
}

export default MenuSection;