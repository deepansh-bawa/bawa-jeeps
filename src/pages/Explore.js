import React from 'react';
import './Explore.css';
import { Link } from 'react-router-dom';

import bannerImg from '../images/banner.jpg';
import tharImg from '../images/thar.jpg';
import fortunerImg from '../images/fortuner.jpg';
import compassImg from '../images/compass.jpg';
import scorpioImg from '../images/scorpio.jpg';
import gurkhaImg from '../images/gurkha.jpg';
import safariImg from '../images/safari.jpg';
import cretaImg from '../images/creta.jpg';
import seltosImg from '../images/seltos.jpg';
import isuzuImg from '../images/isuzu.jpg';
import hectorImg from '../images/hector.jpg';

const jeeps = [
  { name: "Mahindra Thar", img: tharImg, type: "Off-Road SUV", seats: 4, trans: "Manual", rent: "₹3500", fuel: "Diesel", rating: 4.8, mostBooked: true },
  { name: "Toyota Fortuner", img: fortunerImg, type: "Premium SUV", seats: 7, trans: "Automatic", rent: "₹5000", fuel: "Diesel", rating: 4.9, mostBooked: true },
  { name: "Jeep Compass", img: compassImg, type: "Compact SUV", seats: 5, trans: "Manual", rent: "₹4000", fuel: "Petrol", rating: 4.6, mostBooked: false },
  { name: "Mahindra Scorpio", img: scorpioImg, type: "Full-Size SUV", seats: 7, trans: "Manual", rent: "₹3200", fuel: "Diesel", rating: 4.7, mostBooked: false },
  { name: "Force Gurkha", img: gurkhaImg, type: "Off-Road SUV", seats: 4, trans: "Manual", rent: "₹3400", fuel: "Diesel", rating: 4.5, mostBooked: false },
  { name: "Tata Safari", img: safariImg, type: "SUV", seats: 7, trans: "Automatic", rent: "₹3800", fuel: "Diesel", rating: 4.4, mostBooked: true },
  { name: "Hyundai Creta", img: cretaImg, type: "Urban SUV", seats: 5, trans: "Automatic", rent: "₹3000", fuel: "Petrol", rating: 4.3, mostBooked: false },
  { name: "Kia Seltos", img: seltosImg, type: "Urban SUV", seats: 5, trans: "Automatic", rent: "₹3100", fuel: "Petrol", rating: 4.4, mostBooked: false },
  { name: "Isuzu D-Max V-Cross", img: isuzuImg, type: "Pickup SUV", seats: 5, trans: "Manual", rent: "₹3600", fuel: "Diesel", rating: 4.2, mostBooked: false },
  { name: "MG Hector", img: hectorImg, type: "Premium SUV", seats: 5, trans: "Automatic", rent: "₹3700", fuel: "Petrol", rating: 4.5, mostBooked: false },
];

const Explore = () => {
  return (
    <div className="full-width">
      {/* Full-width banner */}
      <div className="hero-section">
        <img src={bannerImg} alt="banner" />
        <div className="hero-content">
          <h1>Explore Jeeps with Bawa</h1>
          <p>Choose your ride, hit the road.</p>
          <Link to="/booking">
            <button>Book Your Jeep</button>
          </Link>
        </div>
      </div>

      {/* Cards Section */}
      <div className="container">
        <h2 className="title">Available Jeeps for Rent</h2>

        <div className="jeep-grid">
          {jeeps.map((jeep, index) => (
            <div className="jeep-card" key={index}>
              <img src={jeep.img} alt={jeep.name} />
              <div className="jeep-info">
                <h3>
                  {jeep.name}
                  {jeep.mostBooked && <span className="most-booked">🔥 Most Booked</span>}
                </h3>
                <p>Type: {jeep.type}</p>
                <p>Seats: {jeep.seats}</p>
                <p>Transmission: {jeep.trans}</p>
                <p>Fuel Type: {jeep.fuel}</p>
                <p>⭐ Rating: {jeep.rating}/5</p>
                <p className="price">Rent: {jeep.rent}/day</p>
                <Link to={`/booking?jeep=${encodeURIComponent(jeep.name)}`}>

                  <button>Book Now</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="container">
        <div className="testimonial-section">
          <h2>What Our Customers Say</h2>
          <div className="testimonial-grid">
            <div className="testimonial-card">
              "DriveNow with Bawa gave me the best road trip experience. The jeep was powerful and clean!"
              <br /><span>– Aman, Chandigarh</span>
            </div>
            <div className="testimonial-card">
              "Affordable pricing and smooth booking process. Highly recommended!"
              <br /><span>– Simran, Mohali</span>
            </div>
            <div className="testimonial-card">
              "They guided us well and even gave extra tips for mountain drives."
              <br /><span>– Rajat, Kasauli</span>
            </div>
          </div>
        </div>
      </div>

      {/* Why Us */}
      <div className="container">
        <div className="why-us">
          <h2>Why Choose DriveNow with Bawa?</h2>
          <div className="why-grid">
            <div>
              <h4>✅ 100% Safety</h4>
              <p>All vehicles are regularly serviced and safety checked.</p>
            </div>
            <div>
              <h4>✅ 24/7 Support</h4>
              <p>Available round the clock for your travel needs.</p>
            </div>
            <div>
              <h4>✅ Best Deals</h4>
              <p>Unbeatable prices with flexible rental options.</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="explore-cta full-width">
        <div className="container">
          <h2>Ready for Your Next Adventure?</h2>
          <p>Browse our jeeps and hit the road today!</p>
          <Link to="/booking">
            <button>Book Now</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Explore;   