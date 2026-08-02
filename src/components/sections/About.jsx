import Button from "../common/Button";
import Container from "../common/Container";

function About() {
  return (
    <section className="py-24 bg-white">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side - Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900"
              alt="J Hotel Interior"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>

          {/* Right Side - Content */}
          <div>

            <p className="text-red-600 uppercase font-semibold tracking-widest">
              About Us
            </p>

            <h2
              className="text-4xl lg:text-5xl font-bold mt-4"
              style={{ fontFamily: "Playfair Display" }}
            >
              A Tradition of Taste & Hospitality
            </h2>

            <p className="mt-6 text-gray-600 leading-8">
              J Hotel is one of the well-known restaurants in Jaffna,
              offering a warm atmosphere, delicious meals, and exceptional
              hospitality. Whether you're enjoying a family dinner,
              celebrating a special occasion, or meeting friends,
              we strive to make every visit memorable.
            </p>

            <div className="mt-8 space-y-4">

              <div className="flex items-center gap-3">
                <span className="text-green-600 text-xl">✔</span>
                <p>Fresh & Quality Ingredients</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-green-600 text-xl">✔</span>
                <p>Comfortable Family Dining</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-green-600 text-xl">✔</span>
                <p>Experienced Chefs</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-green-600 text-xl">✔</span>
                <p>Friendly Customer Service</p>
              </div>

            </div>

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