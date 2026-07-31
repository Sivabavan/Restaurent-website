function Button({ children }) {
  return (
    <button
      className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition duration-300"
    >
      {children}
    </button>
  );
}

export default Button;