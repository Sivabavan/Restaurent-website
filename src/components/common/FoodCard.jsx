function FoodCard(props) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">

      <img
        src={props.image}
        alt={props.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-6">

        <h3 className="text-2xl font-bold">
          {props.name}
        </h3>

        <p className="text-gray-600 mt-3">
          {props.description}
        </p>

        <p className="text-red-600 font-bold text-xl mt-4">
          Rs. {props.price}
        </p>

      </div>

    </div>
  );
}

export default FoodCard;