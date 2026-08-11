import Button from "../common/Button";
import Container from "../common/Container";

function Hero() {
  return (
    <section
      id="home"
      className="w-full bg-gray-50 py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Content */}
          <div className="min-w-0 w-full">

            <p className="text-red-600 font-semibold uppercase tracking-widest text-sm sm:text-base">
              Welcome to J Hotel
            </p>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mt-4 break-words"
              style={{ fontFamily: "Playfair Display" }}
            >
              Experience the Finest Dining in Jaffna
            </h1>

            <p className="text-gray-600 mt-6 text-base sm:text-lg lg:text-xl leading-7 sm:leading-8 max-w-2xl">
              Perfect for family dinners, friendly get-togethers,
              and memorable celebrations. Enjoy delicious meals
              prepared with passion and served with genuine hospitality.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
              <a 
              href="#menu">
                <Button>View Menu</Button>
              </a>

              <a
                href="tel:+94773328510"
                className="border border-red-600 text-red-600 px-6 py-3 rounded-lg hover:bg-red-600 hover:text-white transition"
              >
                Call Now
              </a>
            </div>

          </div>

          {/* Right Side */}
          <div className="min-w-0 w-full flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900"
              alt="Restaurant"
              className="w-full max-w-md h-auto rounded-2xl shadow-xl object-cover"
            />
          </div>

        </div>
      </Container>
    </section>
  );
}

export default Hero;