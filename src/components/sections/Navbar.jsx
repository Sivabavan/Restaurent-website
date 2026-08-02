import Container from "../common/Container";
import logo from "../../assets/logo.jpeg";

function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <Container>
        <div className="flex items-center justify-between h-20">

          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <img
              src="src/assets/logo.jpeg"
              alt="J Hotel Logo"
              className="w-14 h-14 object-contain"
            />

            <div>
              <h1 className="text-2xl font-bold">
                J Hotel
              </h1>

              <p className="text-sm text-gray-500">
                Taste & Hospitality
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <ul className="flex gap-8 font-medium">
            <li>
              <a href="#" className="hover:text-red-600">
                Home
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-red-600">
                About
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-red-600">
                Menu
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-red-600">
                Gallery
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-red-600">
                Contact
              </a>
            </li>
          </ul>

        </div>
      </Container>
    </nav>
  );
}

export default Navbar;