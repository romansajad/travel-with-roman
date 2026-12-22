
import {
  Mountain,
  Phone,
  MapPin,
  MessageCircle,
} from "lucide-react";

import "./Footer.css";

function Footer() {
  const quickLinks = [
    { name: "Home", link: "#home" },
    { name: "Destinations", link: "#destinations" },
    { name: "Tour Packages", link: "#packages" },
    { name: "About Us", link: "#about" },
    { name: "Hotels", link: "#hotels" },
    { name: "Book Your Trip", link: "#booking" },
  ];

  const services = [
    "Hotel Accommodation",
    "Houseboat Stay",
    "Shikara Ride",
    "Kashmir Sightseeing",
    "Tour Packages",
  ];

  return (
    <footer className="footer" id="contact">
      <div className="footer-container">

        <div className="footer-column footer-about">
          <a href="#home" className="footer-logo">
            <Mountain size={32} />
            <span>
              TRAVEL WITH <b>ROMAN</b>
            </span>
          </a>

          <p>
            Discover the beauty of Kashmir with Travel With Roman.
            Enjoy beautiful destinations, comfortable hotel stays,
            houseboats, Shikara rides and unforgettable travel
            experiences.
          </p>

          <a
            href="https://www.instagram.com/theromansajad/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-instagram"
          >
            Instagram
          </a>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul>
            {quickLinks.map((item) => (
              <li key={item.name}>
                <a href={item.link}>{item.name}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h3>Our Services</h3>
          <ul>
            {services.map((service) => (
              <li key={service}>
                <a href="#booking">{service}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column footer-contact">
          <h3>Contact Us</h3>

          <div className="footer-contact-item">
            <Phone size={19} />
            <a href="tel:+918082338807">
              +91 80823 38807
            </a>
          </div>

          <div className="footer-contact-item">
            <MapPin size={19} />
            <span>
              Near Mamta Hotel, Dal Gate, Srinagar,
              Kashmir, India
            </span>
          </div>

          <div className="footer-contact-item">
            <MessageCircle size={19} />
            <a
              href="https://wa.me/918082338807"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us
            </a>
          </div>

          <div className="footer-contact-item">
            <span>◎</span>
            <a
              href="https://www.instagram.com/theromansajad/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow on Instagram
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Travel With Roman.
          All Rights Reserved.
        </p>

        <p>Made with care in Kashmir ❤️</p>
      </div>
    </footer>
  );
}

export default Footer;
