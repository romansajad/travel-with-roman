
import { useState } from "react";
import "./Booking.css";

function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    package: "",
    date: "",
    travellers: "2",
    requirements: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Hello Travel With Roman!

I want to enquire about a Kashmir tour.

Name: ${formData.name}
WhatsApp Number: ${formData.phone}
Package: ${formData.package}
Arrival Date: ${formData.date}
Travellers: ${formData.travellers}
Special Requirements: ${formData.requirements || "None"}

Please share the details.
    `;

    const whatsappURL = `https://wa.me/918082338807?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <section className="booking" id="booking">
      <div className="booking-container">
        <div className="booking-content">
          <p className="booking-subtitle">START YOUR JOURNEY</p>

          <h2>
            Plan Your Perfect
            <span> Kashmir Holiday</span>
          </h2>

          <p>
            Tell us about your travel plans. We will help you
            create a memorable Kashmir experience.
          </p>

          <div className="booking-benefits">
            <div>✓ Comfortable Hotel & Houseboat Stays</div>
            <div>✓ Beautiful Shikara Ride Experiences</div>
            <div>✓ Customised Kashmir Tour Packages</div>
            <div>✓ Friendly Travel Assistance</div>
          </div>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          <h3>Send Your Enquiry</h3>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>WhatsApp Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <label>Select Tour Package</label>
          <select
            name="package"
            value={formData.package}
            onChange={handleChange}
            required
          >
            <option value="">Choose a package</option>
            <option value="Kashmir Short Escape - 4 Days">
              Kashmir Short Escape - 4 Days
            </option>
            <option value="Kashmir Explorer - 6 Days">
              Kashmir Explorer - 6 Days
            </option>
            <option value="Complete Kashmir Tour - 8 Days">
              Complete Kashmir Tour - 8 Days
            </option>
            <option value="Custom Tour">Custom Tour</option>
          </select>

          <label>Arrival Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />

          <label>Number of Travellers</label>
          <select
            name="travellers"
            value={formData.travellers}
            onChange={handleChange}
          >
            <option value="1">1 Traveller</option>
            <option value="2">2 Travellers</option>
            <option value="3">3 Travellers</option>
            <option value="4">4 Travellers</option>
            <option value="5">5 Travellers</option>
            <option value="6+">6+ Travellers</option>
          </select>

          <label>Special Requirements</label>
          <textarea
            name="requirements"
            placeholder="Hotel, houseboat, Shikara ride or other requirements..."
            value={formData.requirements}
            onChange={handleChange}
            rows="4"
          />

          <button type="submit">
            Send Enquiry on WhatsApp
          </button>

          <p className="booking-note">
            Your enquiry will open in WhatsApp. Press Send there to submit it.
          </p>
        </form>
      </div>
    </section>
  );
}

export default Booking;
