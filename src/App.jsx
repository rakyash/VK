import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio"; // ✅ Add this line
import AOS from "aos";
import "aos/dist/aos.css";
import WhatsAppFloatingIcon from "./components/WhatsAppFloatingIcon";

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          {/* <Route path="/portfolio" element={<Portfolio />} />{" "} */}
          {/* ✅ New Route */}
        </Routes>
        <WhatsAppFloatingIcon />
      </main>
      <Footer />
    </div>
  );
}

export default App;
