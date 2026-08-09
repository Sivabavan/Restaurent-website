import Container from "../common/Container";
import FoodCard from "../common/FoodCard";
import menuData from "../../data/menuData";

function FeaturedDishes() {
  return (
    <section className="py-24 bg-gray-50">
      <Container>
        <h2 className="text-4xl font-bold text-center mb-12">
          Featured Dishes
        </h2>
    
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuData.map((dish) => (
            <FoodCard
              key={dish.id}
              name={dish.name}
              description={dish.description}
              price={dish.price}
              image={dish.image}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default FeaturedDishes;