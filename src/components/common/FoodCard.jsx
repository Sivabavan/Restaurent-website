function FoodCard({ image, name, description, price }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300">

      {/* Food Image */}
      <img
        src={image}
        alt={name}
        className="w-full h-56 object-cover"
      />

      {/* Food Information */}
      <div className="p-5 sm:p-6">

        <h3 className="text-xl sm:text-2xl font-bold">
          {name}
        </h3>

        <p className="text-gray-600 mt-3 text-sm sm:text-base leading-6">
          {description}
        </p>

        <p className="text-red-600 font-bold text-lg sm:text-xl mt-4">
          Rs. {price}
        </p>

      </div>

    </div>
  );
}

export default FoodCard;