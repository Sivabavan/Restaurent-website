function FoodCard({ image, name, description, price }){
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">

      <img
        src={image}
        alt={name}
        className="w-full h-56 object-cover"
      />

      <div className="p-6">

        <h3 className="text-2xl font-bold">
          {name}
        </h3>

        <p className="text-gray-600 mt-3">
          {description}
        </p>

        <p className="text-red-600 font-bold text-xl mt-4">
          Rs. {price}
        </p>

      </div>

    </div>
  );
}

export default FoodCard;