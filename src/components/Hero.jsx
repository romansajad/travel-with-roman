
import "./Hero.css";
import heroImage from "../assets/hero-new.png";

function Hero() {
  return (
    <section
      className="hero"
      id="home"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-overlay">
        <div className="hero-content">
          <p className="hero-subtitle">WELCOME TO PARADISE</p>

          <h1>
            Discover the Magic of
            <span> Kashmir</span>
          </h1>

          <p className="hero-description">
            Explore breathtaking mountains, beautiful lakes and
            unforgettable experiences with Travel With Roman.
          </p>

          <div className="hero-buttons">
            <a href="#packages" className="hero-btn">
              Explore Packages
            </a>

            <a href="#booking" className="hero-btn secondary-btn">
              Book Your Trip
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
