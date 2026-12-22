
import "./HotelGallery.css";

import hotel1 from "../assets/hotel1.jpg";
import hotel2 from "../assets/hotel2.jpg";
import hotel3 from "../assets/hotel3.jpg";
import hotel4 from "../assets/hotel4.jpg";
import hotel5 from "../assets/hotel5.jpg";
import hotel6 from "../assets/hotel6.jpg";

function HotelGallery() {
  const hotels = [
    { image: hotel1, name: "Comfortable Deluxe Room" },
    { image: hotel2, name: "Luxury Hotel Room" },
    { image: hotel3, name: "Mountain View Room" },
    { image: hotel4, name: "Premium Stay" },
    { image: hotel5, name: "Elegant Room" },
    { image: hotel6, name: "Beautiful Kashmir Stay" },
  ];

  return (
    <section className="hotel-gallery" id="hotels">
      <div className="hotel-heading">
        <p>COMFORTABLE STAYS</p>
        <h2>Stay in Comfort</h2>
        <span>
          Enjoy comfortable accommodation during your Kashmir journey.
        </span>
      </div>

      <div className="hotel-grid">
        {hotels.map((hotel, index) => (
          <div className="hotel-card" key={index}>
            <div className="hotel-image">
              <img src={hotel.image} alt={hotel.name} />
            </div>

            <div className="hotel-info">
              <h3>{hotel.name}</h3>
              <a href="#booking">Enquire Now →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HotelGallery;
