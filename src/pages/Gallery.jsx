import i6 from "../assets/i6.png";
import i1 from "../assets/i1.jpg";
import i2 from "../assets/i2.jpg";
import i3 from "../assets/i3.jpg";
import i4 from "../assets/i4.jpg";
import i5 from "../assets/i5.jpg";

const Gallery = () => {
  const images = [i1, i2, i3, i4, i5, i6]; // Add all 6 images here

  return (
    <div className="pt-24 p-8 max-w-6xl mx-auto bg-white rounded-2xl shadow-md">
      {/* <h2 className="text-3xl font-bold mb-6 text-purple-700">
        📷 Photo Gallery
      </h2> */}

      {/* Banner Image */}
      <img
        src={i6}
        alt="i6 image"
        className="w-[1200px] mx-auto mb-8 rounded-lg shadow-lg object-cover"
      />

      {/* Grid of images */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-lg shadow hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={img}
              alt={`Photo ${idx + 1}`}
              className="w-full h-[250px] object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
