import { useState } from "react";
import Container from "../common/Container";
import FoodCard from "../common/FoodCard";
import menuData from "../../data/menuData";

function MenuSection() {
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

    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="menu"
      className="w-full bg-gray-50 py-16 sm:py-20 lg:py-24"
    >
      <Container>
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-red-600 font-semibold uppercase tracking-widest text-sm sm:text-base">
            Our Menu
          </p>

          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-4 leading-tight"
          >
            Explore Our Delicious Menu
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg px-2">
            Choose your favorite category and discover our delicious dishes.
          </p>
        </div>

        {/* Search */}
        <div className="w-full max-w-xl mx-auto mb-8">
          <input
            type="text"
            placeholder="Search dishes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-5 sm:px-6 py-3 sm:py-4 rounded-full border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 mb-10 sm:mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-semibold text-sm sm:text-base whitespace-nowrap transition duration-300 ${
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMenu.map((item) => (
              <FoodCard
  key={item.id}
  image={item.image}
  name={item.name}
  description={item.description}
  price={item.price}
/>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-2xl font-semibold text-gray-700">
              No matching dishes
            </h3>

            <p className="text-gray-500 mt-2">
              Try searching for another dish or selecting a different
              category.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}

export default MenuSection;