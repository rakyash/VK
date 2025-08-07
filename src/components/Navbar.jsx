// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// const Navbar = () => {
//   const [isScrolledDown, setIsScrolledDown] = useState(false);
//   const [lastScrollY, setLastScrollY] = useState(0);

//   useEffect(() => {
//     const handleScroll = () => {
//       const currentScrollY = window.scrollY;
//       setIsScrolledDown(currentScrollY > lastScrollY && currentScrollY > 50);
//       setLastScrollY(currentScrollY);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [lastScrollY]);

//   const handleLogoClick = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <nav
//       className={`fixed top-0 w-full z-50 transition-all duration-300 shadow-md bg-white px-6 py-4 flex flex-col items-center ${
//         isScrolledDown ? "opacity-90" : "opacity-100"
//       }`}
//     >
//       {/* Logo */}
//       <div
//         onClick={handleLogoClick}
//         className="text-green-800 font-bold text-2xl cursor-pointer hover:opacity-90 mb-2"
//       >
//         EVARA
//       </div>

//       {/* Nav Links */}
//       <div className="flex space-x-6 text-gray-700 font-medium text-base">
//         <Link
//           to="/"
//           className="hover:underline hover:underline-offset-4 hover:decoration-green-800 transition"
//         >
//           Home
//         </Link>
//         <Link
//           to="/about"
//           className="hover:underline hover:underline-offset-4 hover:decoration-green-800 transition"
//         >
//           About
//         </Link>
//         <Link
//           to="/services"
//           className="hover:underline hover:underline-offset-4 hover:decoration-green-800 transition"
//         >
//           Services
//         </Link>
//         <Link
//           to="/services"
//           className="hover:underline hover:underline-offset-4 hover:decoration-green-800 transition"
//         >
//           Services
//         </Link>
//         <Link
//           to="/contact"
//           className="hover:underline hover:underline-offset-4 hover:decoration-green-800 transition"
//         >
//           Contact
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import Logo from "../assets/Logo.png"; // Assuming you have a logo image
// const Navbar = () => {
//   const [isScrolledDown, setIsScrolledDown] = useState(false);
//   const [lastScrollY, setLastScrollY] = useState(0);

//   useEffect(() => {
//     const handleScroll = () => {
//       const currentScrollY = window.scrollY;
//       setIsScrolledDown(currentScrollY > lastScrollY && currentScrollY > 50);
//       setLastScrollY(currentScrollY);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [lastScrollY]);

//   const handleLogoClick = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <nav
//       className={`fixed top-0 w-full z-50 transition-all duration-300 shadow-md bg-white px-6 py-4 flex flex-col items-center ${
//         isScrolledDown ? "opacity-90" : "opacity-100"
//       }`}
//     >
//       {/* Logo */}
//       <div
//         onClick={handleLogoClick}
//         className="text-green-800 font-bold text-2xl cursor-pointer hover:opacity-90 mb-2"
//       >
//         EVARA
//       </div>

//       {/* Nav Links */}
//       <div className="flex space-x-6 text-gray-700 font-medium text-base">
//         <Link
//           to="/"
//           className="hover:underline hover:underline-offset-4 hover:decoration-green-800 transition"
//         >
//           Home
//         </Link>
//         <Link
//           to="/about"
//           className="hover:underline hover:underline-offset-4 hover:decoration-green-800 transition"
//         >
//           About
//         </Link>
//         <Link
//           to="/services"
//           className="hover:underline hover:underline-offset-4 hover:decoration-green-800 transition"
//         >
//           Services
//         </Link>
//         <Link
//           to="/contact"
//           className="hover:underline hover:underline-offset-4 hover:decoration-green-800 transition"
//         >
//           Contact
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/Logo.jpg"; // Make sure this path is correct

const Navbar = () => {
  const [isScrolledDown, setIsScrolledDown] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolledDown(currentScrollY > lastScrollY && currentScrollY > 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 shadow-md bg-white px-2 ${
        isScrolledDown ? "py-1" : "py-2"
      } flex flex-col items-center ${
        isScrolledDown ? "opacity-90" : "opacity-100"
      }`}
    >
      <div onClick={handleLogoClick} className="mb-2 cursor-pointer">
        {/* <img
          src={Logo}
          alt="Logo"
          className="h-32 w-34 hover:opacity-90 transition duration-200"
        /> */}
        <img
          src={Logo}
          alt="Logo"
          className={`transition-all duration-300 ${
            isScrolledDown ? "h-12 w-auto" : "h-14 w-auto"
          } hover:opacity-90`}
        />
      </div>
      {/* Nav Links */}
      <div className="flex space-x-6 text-gray-700 font-extrabold text-base">
        <Link
          to="/"
          className="hover:underline hover:underline-offset-4 hover:decoration-green-800 transition"
        >
          Home
        </Link>
        <Link
          to="/about"
          className="hover:underline hover:underline-offset-4 hover:decoration-green-800 transition"
        >
          About
        </Link>
        <Link
          to="/services"
          className="hover:underline hover:underline-offset-4 hover:decoration-green-800 transition"
        >
          Services
        </Link>
        <Link
          to="/contact"
          className="hover:underline hover:underline-offset-4 hover:decoration-green-800 transition"
        >
          Contact
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
