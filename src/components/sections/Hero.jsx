import Button from "../common/Button";
import Container from "../common/Container";

function Hero() {
  return (
    <section className="bg-gray-50 py-24">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>
            <p className="text-red-600 font-semibold uppercase tracking-widest">
              Welcome to J Hotel
            </p>

            <h1
              className="text-5xl lg:text-6xl font-bold leading-tight mt-4"
              style={{ fontFamily: "Playfair Display" }}
            >
              Experience the Finest Dining in Jaffna
            </h1>

            <p className="text-gray-600 mt-6 text-lg leading-8">
              Perfect for family dinners, friendly get-togethers,
              and memorable celebrations. Enjoy delicious meals
              prepared with passion and served with genuine hospitality.
            </p>

            <div className="flex gap-4 mt-8">
              <Button>View Menu</Button>

              <a
                href="tel:+94773328510"
                className="border border-red-600 text-red-600 px-6 py-3 rounded-lg hover:bg-red-600 hover:text-white transition"
              >
                Call Now
              </a>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex justify-center">
           <img
  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900"
  alt="Restaurant"
  className="w-full max-w-md rounded-2xl shadow-xl"
/>
          </div>

        </div>
      </Container>
    </section>
  );
}

export default Hero;