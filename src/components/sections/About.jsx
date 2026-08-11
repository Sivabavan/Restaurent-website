import Button from "../common/Button";
import Container from "../common/Container";

function About() {
  return (
    <section id="about" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Side - Image */}
          <div className="min-w-0 w-full">
            <img
              src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900"
              alt="J Hotel Interior"
              className="w-full h-auto object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Right Side - Content */}
          <div className="min-w-0 w-full">

            <p className="text-red-600 uppercase font-semibold tracking-widest text-sm sm:text-base">
              About Us
            </p>

            <h2
              className="text-4xl sm:text-5xl lg:text-5xl font-bold leading-tight mt-4"
              style={{ fontFamily: "Playfair Display" }}
            >
              A Tradition of Taste & Hospitality
            </h2>

            <p className="mt-6 text-gray-600 text-base sm:text-lg leading-7 sm:leading-8">
              J Hotel is one of the well-known restaurants in Jaffna,
              offering a warm atmosphere, delicious meals, and exceptional
              hospitality. Whether you're enjoying a family dinner,
              celebrating a special occasion, or meeting friends,
              we strive to make every visit memorable.
            </p>

            {/* Features */}
            <div className="mt-8 space-y-4">

              <div className="flex items-center gap-3">
                <span className="text-green-600 text-xl flex-shrink-0">
                  ✔
                </span>
                <p>Fresh & Quality Ingredients</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-green-600 text-xl flex-shrink-0">
                  ✔
                </span>
                <p>Comfortable Family Dining</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-green-600 text-xl flex-shrink-0">
                  ✔
                </span>
                <p>Experienced Chefs</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-green-600 text-xl flex-shrink-0">
                  ✔
                </span>
                <p>Friendly Customer Service</p>
              </div>

            </div>

            {/* Button */}
            <div className="mt-10">
              <Button>Learn More</Button>
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}

export default About;