import { useState } from "react";
import Container from "../common/Container";
import galleryData from "../../data/galleryData";

function GallerySection() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="gallery" className="py-24 bg-white">
      <Container>

        {/* Section Heading */}
        <div className="text-center mb-12">
          <p className="text-red-600 font-semibold uppercase tracking-widest">
            Our Gallery
          </p>

          <h2 className="text-5xl font-bold mt-4 mb-4">
            A Glimpse of J Hotel
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Take a look at our restaurant, delicious food, and dining
            experience.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryData.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-xl shadow-md"
            >
              <img
                src={item.image}
                alt={item.alt}
                onClick={() => setSelectedImage(item.image)}
                className="w-full h-72 object-cover transition duration-500 group-hover:scale-110 cursor-pointer"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition duration-500 pointer-events-none">
              </div>
            </div>
          ))}
        </div>

        {/* Image Viewer */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">

            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white text-4xl hover:text-red-400 transition"
              aria-label="Close image"
            >
              &times;
            </button>

            {/* Large Image */}
            <img
              src={selectedImage}
              alt="J Hotel gallery"
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
            />

          </div>
        )}

      </Container>
    </section>
  );
}

export default GallerySection;