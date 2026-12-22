
import "./Destinations.css";

import srinagarImage from "../assets/srinagar.jpg";
import gulmargImage from "../assets/gulmarg.jpg";
import pahalgamImage from "../assets/pahalgam.jpg";
import sonamargImage from "../assets/sonamarg.jpg";

function Destinations() {
  const places = [
    {
      name: "Srinagar",
      description: "Experience Dal Lake, houseboats and beautiful gardens.",
      image: srinagarImage,
    },
    {
      name: "Gulmarg",
      description: "Enjoy snow-covered mountains and breathtaking views.",
      image: gulmargImage,
    },
    {
      name: "Pahalgam",
      description: "Discover peaceful valleys, rivers and green meadows.",
      image: pahalgamImage,
    },
    {
      name: "Sonamarg",
      description: "Explore glaciers and the beauty of the mountains.",
      image: sonamargImage,
    },
  ];

  return (
    <section className="destinations" id="destinations">
      <div className="section-heading">
        <p>EXPLORE KASHMIR</p>
        <h2>Popular Destinations</h2>
        <span>
          Discover the most beautiful places in the paradise of Kashmir.
        </span>
      </div>

      <div className="destination-grid">
        {places.map((place) => (
          <div className="destination-card" key={place.name}>
            <img src={place.image} alt={place.name} />

            <div className="destination-info">
              <h3>{place.name}</h3>
              <p>{place.description}</p>
              <a href="#booking">Explore More →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Destinations;
