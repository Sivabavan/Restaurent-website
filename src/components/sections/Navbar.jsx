import { useState } from "react";
import Container from "../common/Container";
import logo from "../../assets/logo.jpeg";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <Container>
        <div className="flex items-center justify-between py-3">

          {/* Logo Section */}
          <a
            href="#home"
            onClick={closeMenu}
            className="flex items-center gap-3"
          >
            <img
              src={logo}
              alt="J Hotel Logo"
              className="w-14 h-14 object-contain"
            />

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                J Hotel
              </h1>

              <p className="text-sm text-gray-500">
                Taste & Hospitality
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8 font-medium">
            <li>
              <a
                href="#home"
                className="hover:text-red-600 transition"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#about"
                className="hover:text-red-600 transition"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#menu"
                className="hover:text-red-600 transition"
              >
                Menu
              </a>
            </li>

            <li>
              <a
                href="#gallery"
                className="hover:text-red-600 transition"
              >
                Gallery
              </a>
            </li>

            <li>
              <a
                href="#contact"
                className="hover:text-red-600 transition"
              >
                Contact
              </a>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-3xl text-gray-800"
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>

        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <ul className="flex flex-col gap-4 font-medium">

              <li>
                <a
                  href="#home"
                  onClick={closeMenu}
                  className="block hover:text-red-600 transition"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  onClick={closeMenu}
                  className="block hover:text-red-600 transition"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="#menu"
                  onClick={closeMenu}
                  className="block hover:text-red-600 transition"
                >
                  Menu
                </a>
              </li>

              <li>
                <a
                  href="#gallery"
                  onClick={closeMenu}
                  className="block hover:text-red-600 transition"
                >
                  Gallery
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="block hover:text-red-600 transition"
                >
                  Contact
                </a>
              </li>

            </ul>
          </div>
        )}

      </Container>
    </nav>
  );
}

export default Navbar;