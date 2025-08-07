// import React from "react";
// import i1 from "../assets/i1.jpg";
// import i2 from "../assets/i2.jpg";
// import i3 from "../assets/i3.jpg";
// import i4 from "../assets/i4.jpg";
// import i5 from "../assets/i5.jpg";
// import i6 from "../assets/i6.png";

// const portfolioItems = [
//   {
//     id: 1,
//     title: "Wedding Shoot",
//     description: "Capturing timeless wedding moments.",
//     image: i1,
//   },
//   {
//     id: 2,
//     title: "Pre-Wedding",
//     description: "Romantic and candid pre-wedding memories.",
//     image: i2,
//   },
//   {
//     id: 3,
//     title: "Events",
//     description: "Lively event photography with every detail.",
//     image: i3,
//   },
//   {
//     id: 4,
//     title: "Candid Shots",
//     description: "Natural, real, and beautiful expressions.",
//     image: i4,
//   },
//   {
//     id: 5,
//     title: "Wedding Film",
//     description: "A cinematic love story in motion.",
//     image: i5,
//   },
//   {
//     id: 6,
//     title: "Haldi Ceremony",
//     description: "Vibrant and emotional moments from Haldi.",
//     image: i6,
//   },
//   {
//     id: 7,
//     title: "Reception",
//     description: "Elegant reception highlights and smiles.",
//     image: i1,
//   },
//   {
//     id: 8,
//     title: "Portraits",
//     description: "Striking portraits capturing emotions.",
//     image: i2,
//   },
// ];

// const Services = () => {
//   return (
//     <section className="pt-44 py-16 px-4 bg-bgLight" id="portfolio">
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
//         {portfolioItems.map((item) => (
//           <div
//             key={item.id}
//             className="bg-white shadow-lg rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300"
//           >
//             <img
//               src={item.image}
//               alt={item.title}
//               className="w-full h-56 object-cover"
//             />
//             <div className="p-4">
//               <h3 className="text-xl font-semibold text-secondary">
//                 {item.title}
//               </h3>
//               <p className="text-accent mt-2">{item.description}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Services;

import React from "react";
import i1 from "../assets/i1.jpg";
import i2 from "../assets/i2.jpg";
import i3 from "../assets/i3.jpg";
import i4 from "../assets/i4.jpg";
import i5 from "../assets/i5.jpg";
import i6 from "../assets/i6.png";

const portfolioItems = [
  {
    id: 1,
    title: "Wedding Shoot",
    description: "Capturing timeless wedding moments.",
    image: i1,
  },
  {
    id: 2,
    title: "Pre-Wedding",
    description: "Romantic and candid pre-wedding memories.",
    image: i2,
  },
  {
    id: 3,
    title: "Events",
    description: "Lively event photography with every detail.",
    image: i3,
  },
  {
    id: 4,
    title: "Candid Shots",
    description: "Natural, real, and beautiful expressions.",
    image: i4,
  },
  {
    id: 5,
    title: "Wedding Film",
    description: "A cinematic love story in motion.",
    image: i5,
  },
  {
    id: 6,
    title: "Haldi Ceremony",
    description: "Vibrant and emotional moments from Haldi.",
    image: i6,
  },
  {
    id: 7,
    title: "Reception",
    description: "Elegant reception highlights and smiles.",
    image: i1,
  },
  {
    id: 8,
    title: "Portraits",
    description: "Striking portraits capturing emotions.",
    image: i2,
  },
];

const Services = () => {
  return (
    <section className="pt-44 py-16 px-4 bg-bgLight" id="portfolio">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 max-w-7xl mx-auto">
        {portfolioItems.map((item, index) => (
          <div
            key={item.id}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="group bg-white shadow-lg rounded-lg overflow-hidden transition-transform duration-150 hover:shadow-xl"
          >
            <div className="overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-56 object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-secondary">
                {item.title}
              </h3>
              <p className="text-accent mt-2">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
