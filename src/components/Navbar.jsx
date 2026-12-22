
import { useState } from "react";
import { Menu, X, Mountain } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", link: "#home" },
    { name: "Destinations", link: "#destinations" },
    { name: "Packages", link: "#packages" },
    { name: "About", link: "#about" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="navbar-logo">
        <Mountain size={30} />
        <span>
          TRAVEL WITH <b>ROMAN</b>
        </span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={27} /> : <Menu size={27} />}
      </button>

      <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
        {navLinks.map((item) => (
          <a
            key={item.name}
            href={item.link}
            onClick={() => setMenuOpen(false)}
          >
            {item.name}
          </a>
        ))}

        <a
          href="#booking"
          className="navbar-booking"
          onClick={() => setMenuOpen(false)}
        >
          Book Your Trip
        </a>

        <a
          href="https://www.instagram.com/theromansajad/"
          target="_blank"
          rel="noopener noreferrer"
          className="instagram-link"
          onClick={() => setMenuOpen(false)}
        >
          Instagram
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
