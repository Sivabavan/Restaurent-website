import Container from "../common/Container";
import FeatureCard from "../common/FeatureCard";

import {
  FaUtensils,
  FaUsers,
  FaShippingFast,
  FaUserTie,
} from "react-icons/fa";

function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <Container>

        <div className="text-center mb-16">

          <p className="text-red-600 font-semibold uppercase tracking-widest">
            Why Choose Us
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Experience the J Hotel Difference
          </h2>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          <FeatureCard
            icon={<FaUtensils />}
            title="Delicious Food"
            description="Prepared with fresh ingredients and authentic Sri Lankan flavors."
          />

          <FeatureCard
            icon={<FaUsers />}
            title="Family Friendly"
            description="Comfortable dining environment for families and friends."
          />

          <FeatureCard
            icon={<FaShippingFast />}
            title="Fast Service"
            description="Quick and efficient service without compromising quality."
          />

          <FeatureCard
            icon={<FaUserTie />}
            title="Experienced Chefs"
            description="Skilled chefs creating memorable meals with passion."
          />

        </div>

      </Container>
    </section>
  );
}

export default WhyChooseUs;