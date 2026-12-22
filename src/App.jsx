
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Destinations from "./components/Destinations.jsx";
import Packages from "./components/Packages.jsx";
import HotelGallery from "./components/HotelGallery.jsx";
import About from "./components/About.jsx";
import Booking from "./components/Booking.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Destinations />
      <Packages />
      <HotelGallery />
      <About />
      <Booking />
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;
