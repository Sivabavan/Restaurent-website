import biriyani from "../assets/chickenBriyani.jpg";
import friedRice from "../assets/sea-food.jpg";
import kottu from "../assets/chicken-kottu.jpg";
import faluda from "../assets/faluda.png";
import brownie from "../assets/chocolateBrownie.png";

const menuData = [
  {
    id: 1,
    name: "Chicken Biriyani",
    description: "Aromatic basmati rice with tender chicken.",
    price: 1200,
    category: "Rice",
    image: biriyani,
  },
  {
    id: 2,
    name: "Seafood Fried Rice",
    description: "Fresh seafood stir-fried with fragrant rice.",
    price: 1500,
    category: "Rice",
    image: friedRice,
  },
  {
    id: 3,
    name: "Chicken Kottu",
    description: "Sri Lankan style chopped roti with chicken.",
    price: 1100,
    category: "Kottu",
    image: kottu,
  },
  {
    id: 4,
    name: "Faluda",
    description: "Refreshing milk-based dessert drink.",
    price: 650,
    category: "Drinks",
    image: faluda,
  },
  {
    id: 5,
    name: "Chocolate Brownie",
    description: "Rich chocolate brownie served warm.",
    price: 700,
    category: "Desserts",
    image: brownie,
  },
];

export default menuData;