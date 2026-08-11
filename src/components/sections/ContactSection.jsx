import Container from "../common/Container";

function ContactSection() {
  const contactInfo = [
    {
      title: "Our Location",
      value: "J Hotel, No 146, Pungankulam Road, Jaffna, Sri Lanka",
      icon: "📍",
    },
    {
      title: "Call Us",
      value: "+94 77 332 8510",
      icon: "📞",
      link: "tel:+94773328510",
    },
    {
      title: "Opening Hours",
      value: "10:00 AM - 10:00 PM",
      icon: "🕐",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <Container>

        {/* Section Heading */}
        <div className="text-center mb-12">
          <p className="text-red-600 font-semibold uppercase tracking-widest">
            Contact Us
          </p>

          <h2 className="text-5xl font-bold mt-4 mb-4">
            We'd Love to Hear From You
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Visit J Hotel, give us a call, or get in touch with us.
            We look forward to welcoming you.
          </p>
        </div>

        {/* Contact Information + Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Left Side - Contact Information */}
          <div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-6">
              {contactInfo.map((info) => (
                <div
                  key={info.title}
                  className="bg-white rounded-xl p-8 text-center shadow-md"
                >
                  <div className="text-4xl mb-4">
                    {info.icon}
                  </div>

                  <h3 className="text-xl font-bold mb-2">
                    {info.title}
                  </h3>

                  {info.link ? (
                    <a
                      href={info.link}
                      className="text-gray-600 hover:text-red-600 transition"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-gray-600">
                      {info.value}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* WhatsApp Button */}
            <div className="text-center mt-8">
              <a
                href="https://wa.me/94773328510"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-green-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-700 transition duration-300"
              >
                <span className="text-2xl">💬</span>
                Chat With Us on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Side - Google Map */}
          <div className="overflow-hidden rounded-2xl shadow-lg h-[450px]">
            <iframe
              src="https://www.google.com/maps?q=J+Hotel,+No+146,+Pungankulam+Road,+Jaffna,+Sri+Lanka&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="J Hotel Location"
            ></iframe>
          </div>

        </div>

      </Container>
    </section>
  );
}

export default ContactSection;