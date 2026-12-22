
import "./Packages.css";

function Packages() {
  const packages = [
    {
      name: "Kashmir Short Escape",
      duration: "4 Days / 3 Nights",
      price: "₹9,999",
      itinerary: [
        ["Day 1", "Srinagar arrival, airport pickup and hotel check-in."],
        ["Day 2", "Srinagar sightseeing and hotel stay."],
        ["Day 3", "Houseboat stay and Shikara ride on Dal Lake."],
        ["Day 4", "Breakfast, checkout and airport drop."],
      ],
    },
    {
      name: "Kashmir Explorer",
      duration: "6 Days / 5 Nights",
      price: "₹14,999",
      popular: true,
      itinerary: [
        ["Day 1", "Arrival in Srinagar and hotel check-in."],
        ["Day 2", "Srinagar local sightseeing and hotel stay."],
        ["Day 3", "Gulmarg excursion and hotel stay."],
        ["Day 4", "Pahalgam excursion and hotel stay."],
        ["Day 5", "Houseboat stay and Shikara ride."],
        ["Day 6", "Breakfast, checkout and departure."],
      ],
    },
    {
      name: "Complete Kashmir Tour",
      duration: "8 Days / 7 Nights",
      price: "₹19,999",
      itinerary: [
        ["Day 1", "Srinagar arrival and hotel check-in."],
        ["Day 2", "Srinagar sightseeing and hotel stay."],
        ["Day 3", "Houseboat stay and Shikara ride."],
        ["Day 4", "Gulmarg sightseeing and hotel stay."],
        ["Day 5", "Pahalgam excursion and hotel stay."],
        ["Day 6", "Pahalgam sightseeing and hotel stay."],
        ["Day 7", "Sonamarg excursion and hotel stay."],
        ["Day 8", "Breakfast, checkout and airport drop."],
      ],
    },
  ];

  const inclusions = [
    "Hotel accommodation",
    "Houseboat stay",
    "Shikara ride",
    "Airport pickup and drop",
    "Local sightseeing",
    "Transport as per itinerary",
  ];

  return (
    <section className="packages" id="packages">
      <div className="section-heading">
        <p>EXPLORE KASHMIR WITH US</p>
        <h2>Our Kashmir Tour Packages</h2>
        <span>
          Complete Kashmir holidays with stays, sightseeing and memorable experiences.
        </span>
      </div>

      <div className="package-grid">
        {packages.map((item) => (
          <div
            className={`package-card ${item.popular ? "popular" : ""}`}
            key={item.name}
          >
            {item.popular && (
              <div className="popular-tag">MOST POPULAR</div>
            )}

            <h3>{item.name}</h3>
            <p className="package-duration">{item.duration}</p>

            <h2 className="package-price">{item.price}</h2>
            <p className="per-person">Starting price per person</p>

            <h4 className="included-heading">Package Includes</h4>

            <ul className="package-inclusions">
              {inclusions.map((feature) => (
                <li key={feature}>✓ {feature}</li>
              ))}
            </ul>

            <details className="itinerary-details">
              <summary>View Day-wise Itinerary</summary>

              <div className="itinerary-list">
                {item.itinerary.map(([day, plan]) => (
                  <div className="itinerary-item" key={day}>
                    <strong>{day}</strong>
                    <p>{plan}</p>
                  </div>
                ))}
              </div>
            </details>

            <a href="#booking" className="package-button">
              Book This Package
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Packages;
