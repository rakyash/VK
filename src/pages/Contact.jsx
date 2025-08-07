// import React from "react";
// import {
//   FaInstagram,
//   FaFacebookF,
//   FaTwitter,
//   FaLinkedinIn,
//   FaYoutube,
//   FaTiktok,
// } from "react-icons/fa";

// const Contact = () => {
//   return (
//     <div className="pt-44 px-4 md:px-16 bg-white text-black">
//       <div className="flex flex-col md:flex-row gap-10">
//         {/* Left content */}
//         <div className="md:w-1/2 space-y-6">
//           <h2 className="text-3xl font-bold">Say Hello</h2>
//           <p>
//             Please submit your details, and we’ll reach out within one business
//             hour. We’re here to connect with you from 10 AM to 7 PM.
//           </p>

//           <div>
//             <h3 className="font-semibold">Contact Us / WhatsApp</h3>
//             <p>+91 9036361020</p>
//             <p>+91 8431234470</p>
//           </div>

//           <div>
//             <h3 className="font-semibold">Email</h3>
//             <p>Letstalk@royalecamera.com</p>
//           </div>

//           <div>
//             <h3 className="font-semibold">Social Media</h3>
//             <div className="flex gap-4 text-2xl">
//               <FaInstagram className="text-pink-500 hover:scale-110 transition" />
//               <FaFacebookF className="text-blue-600 hover:scale-110 transition" />
//               <FaTwitter className="text-sky-500 hover:scale-110 transition" />
//               <FaLinkedinIn className="text-blue-800 hover:scale-110 transition" />
//               <FaYoutube className="text-red-600 hover:scale-110 transition" />
//               <FaTiktok className="text-black hover:scale-110 transition" />
//             </div>
//           </div>

//           <div>
//             <h3 className="font-semibold">Address</h3>
//             <p>Located in: Brigade World Trade Center Kochi</p>
//             <p>
//               World Trade Center, Infopark Campus, Infopark, Kakkanad, Kerala
//               682030
//             </p>
//           </div>

//           <div>
//             <h3 className="font-semibold">Opening Hours</h3>
//             <p>All day: 10:00 am – 7:00 pm</p>
//           </div>

//           {/* Google Map */}
//           <div className="mt-4">
//             <iframe
//               title="Google Map"
//               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.5985383604256!2d76.33481237506024!3d10.007728672303756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080c96c42f06d3%3A0xc290fce14db0082f!2sBrigade%20World%20Trade%20Center%2C%20Infopark%2C%20Kakkanad%2C%20Kerala%20682030!5e0!3m2!1sen!2sin!4v1698937894117!5m2!1sen!2sin"
//               width="100%"
//               height="250"
//               style={{ border: 0 }}
//               allowFullScreen=""
//               loading="lazy"
//               referrerPolicy="no-referrer-when-downgrade"
//             ></iframe>
//           </div>
//         </div>

//         {/* Right form (Get in Touch) */}
//         <div className="md:w-1/2">
//           <div className="bg-gray-100 p-6 rounded-md shadow-md max-w-md mx-auto">
//             <h2 className="text-xl font-bold mb-4 text-center">Get In Touch</h2>
//             <form className="space-y-4">
//               <input
//                 type="text"
//                 placeholder="Your Name"
//                 className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
//               />
//               <input
//                 type="email"
//                 placeholder="Your Email"
//                 className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
//               />
//               <textarea
//                 rows="4"
//                 placeholder="Your Message"
//                 className="w-full p-2 border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-black"
//               ></textarea>
//               <button
//                 type="submit"
//                 className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition duration-300 ease-in-out hover:bg-purple-600 hover:scale-105"
//               >
//                 Send Message
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Contact;
//

import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";

const Contact = () => {
  return (
    <div className="pt-40 px-6 md:px-20 bg-gradient-to-br from-white via-gray-50 to-white text-gray-800 min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
        {/* Left Panel */}
        <div
          className="md:w-1/2 space-y-6"
          data-aos="fade-right"
          data-aos-delay="100"
        >
          <h2 className="text-4xl font-extrabold text-black">Let’s Talk</h2>
          <p className="text-lg text-gray-600">
            Submit your details, and we’ll reach out within one business hour.
            Available from <span className="font-semibold">10 AM – 7 PM</span>.
          </p>

          <div className="space-y-2">
            <h3 className="font-bold">Phone / WhatsApp</h3>
            <p>📞 +91 7349417010</p>
            <p>📞 +91 9632128223</p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold">Email</h3>
            <p>📧 vijaykumarkhot16@gmail.com</p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold">Social</h3>
            <div className="flex gap-4 text-2xl">
              <FaInstagram className="text-pink-600 hover:scale-110 transition" />
              {/* <FaFacebookF className="text-blue-600 hover:scale-110 transition" />
              <FaTwitter className="text-sky-500 hover:scale-110 transition" />
              <FaLinkedinIn className="text-blue-700 hover:scale-110 transition" /> */}
              <FaYoutube className="text-red-600 hover:scale-110 transition" />
              {/* <FaTiktok className="text-black hover:scale-110 transition" /> */}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold">Address</h3>
            <p>
              📍 Brigade World Trade Center, Infopark, Kakkanad, Kerala 682030
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold">Opening Hours</h3>
            <p>🕒 24 X 7 (All Days)</p>
          </div>

          <div className="rounded overflow-hidden mt-4 shadow-md">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.5985383604256!2d76.33481237506024!3d10.007728672303756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080c96c42f06d3%3A0xc290fce14db0082f!2sBrigade%20World%20Trade%20Center%2C%20Infopark%2C%20Kakkanad%2C%20Kerala%20682030!5e0!3m2!1sen!2sin!4v1698937894117!5m2!1sen!2sin"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Right Panel - Contact Form */}
        <div className="md:w-1/2" data-aos="fade-left" data-aos-delay="200">
          <div className="bg-white p-8 rounded-xl shadow-lg space-y-6">
            <h2 className="text-2xl font-bold text-center">Get In Touch</h2>
            <form className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black resize-none"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-black text-white py-3 rounded-lg hover:bg-purple-600 hover:scale-105 transition duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
