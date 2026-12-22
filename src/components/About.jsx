
import "./About.css";
import aboutImage from "../assets/hero-new.png";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-image">
          <img
            src={aboutImage}
            alt="Beautiful Kashmir Dal Lake landscape"
          />

          <div className="about-experience">
            <h3>Kashmir</h3>
            <p>Paradise on Earth</p>
          </div>
        </div>

        <div className="about-content">
          <p className="about-subtitle">
            ABOUT TRAVEL WITH ROMAN
          </p>

          <h2>
            Your Journey to
            <span> Paradise Begins Here</span>
          </h2>

          <p className="about-description">
            Travel With Roman is dedicated to making your Kashmir
            holiday comfortable, memorable and stress-free.
            Discover the beauty of Kashmir with thoughtfully
            arranged travel experiences.
          </p>

          <p className="about-description">
            From comfortable hotel stays and beautiful houseboats
            to peaceful Shikara rides and sightseeing tours,
            we help bring your Kashmir holiday together.
          </p>

          <div className="about-features">
            <div>✓ Hotel & Houseboat Stays</div>
            <div>✓ Shikara Ride Experiences</div>
            <div>✓ Kashmir Sightseeing</div>
            <div>✓ Tour Packages & Transport</div>
          </div>

          <a href="#booking" className="about-button">
            Plan Your Journey
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
