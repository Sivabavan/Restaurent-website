import Container from "../common/Container";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <Container>

        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-16">

          {/* Restaurant Information */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              J Hotel
            </h2>

            <p className="text-gray-400 leading-relaxed">
              Enjoy delicious food, a welcoming atmosphere,
              and a memorable dining experience at J Hotel.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#home" className="hover:text-white transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-white transition">
                  About
                </a>
              </li>

              <li>
                <a href="#menu" className="hover:text-white transition">
                  Menu
                </a>
              </li>

              <li>
                <a href="#gallery" className="hover:text-white transition">
                  Gallery
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-white transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Contact Us
            </h3>

            <div className="space-y-3 text-gray-400">

              <p>
                📍 No. 146, Pungankulam Road,
                Jaffna, Sri Lanka
              </p>

              <p>
                📞 +94 77 332 8510
              </p>

              <p>
                🕐 10:00 AM - 10:00 PM
              </p>

            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 py-6 text-center">
          <p className="text-gray-500 text-sm">
            © 2026 J Hotel. All rights reserved.
          </p>
        </div>

      </Container>
    </footer>
  );
}

export default Footer;