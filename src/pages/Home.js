import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import jeep1 from '../images/jeep1.jpg';
import jeep2 from '../images/jeep2.jpg';
import jeep3 from '../images/jeep3.jpg';
import shimla from '../images/shimla.jpg';
import manali from '../images/manali.jpg';
import dalhousie from '../images/dalhousie.jpg';

const Home = () => {
  const navigate = useNavigate();

  const handleBooking = () => {
    navigate('/booking?jeep=Mahindra Thar'); // You can change the jeep name dynamically later if needed
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay">
          <div className="hero-text">
            <h1>Drive Into the Wild</h1>
            <p>Your adventure begins with a Jeep</p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={() => navigate('/explore')}>Explore Jeeps</button>
              <button className="btn-secondary" onClick={handleBooking}>Book Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>Why Choose DriveNow?</h2>
        <div className="features-grid">
          <div className="feature-box">
            <h3>🗓️ Easy Booking</h3>
            <p>
              Book your jeep online in just a few clicks.
              Choose your favorite model, select your dates, and confirm instantly without any hassle.
              Our seamless booking process ensures you're on the road in no time.
              Choose your location, pickup time, and model—no paperwork, no delays.
              Perfect for weekend getaways and wild adventures.
            </p>
          </div>
          <div className="feature-box">
            <h3>📞 24/7 Support</h3>
            <p>
              We’re always here to assist you anytime, anywhere.
              Whether you have a question, need help with booking,
              or face an issue during your trip — our support team is available 24/7 to assist you instantly.
              Need help? Our dedicated support team is available round-the-clock to ensure your journey goes smoothly.
            </p>
          </div>
          <div className="feature-box">
            <h3>💸 Affordable Pricing</h3>
            <p>
              Top-notch jeeps at unbeatable prices.
              We offer transparent and budget-friendly rates with no hidden charges — perfect for every traveler’s pocket.
              Drive your dream Jeep without burning your wallet!
              We provide affordable rental plans designed to suit your budget.
            </p>
          </div>
        </div>
      </section>

      {/* Jeep Showcase */}
      <section className="jeep-showcase">
        <h2>Top Picks for You</h2>
        <p>Rugged. Reliable. Ready for anything.</p>
        <div className="jeep-images">
          <img src={jeep1} alt="Jeep 1" />
          <img src={jeep2} alt="Jeep 2" />
          <img src={jeep3} alt="Jeep 3" />
        </div>
      </section>

      {/* ⭐ Popular Destinations Section */}
      <section className="destinations-section">
        <h2>Popular Destinations</h2>
        <p>Explore the most loved hill spots with our powerful Jeeps.</p>
        <div className="destinations-grid">
          <div className="destination-card">
            <img src={shimla} alt="Shimla" />
            <h3>Shimla</h3>
            <p>🏔️ Shimla - Explore the Queen of Hills in a powerful Jeep. From Kufri to Naldehra, our 4x4 Jeeps handle it all.
              ✅ Ideal for: Hill drives
              📍 Pick-up: ISBT / Mall Road
            </p>
          </div>
          <div className="destination-card">
            <img src={manali} alt="Manali" />
            <h3>Manali</h3>
            <p>🏞️ Manali - Off-road adventure to Rohtang or Solang Valley with rugged Jeeps.
              ✅ Ideal for: Snow trips
              📍 Pick-up: Bus Stand / Mall Road
            </p>
          </div>
          <div className="destination-card">
            <img src={dalhousie} alt="Dalhousie" />
            <h3>Dalhousie</h3>
            <p>🌄 Dalhousie - Peaceful pine forest drives to Khajjiar and beyond.
              ✅ Ideal for: Nature lovers
              📍 Pick-up: Gandhi Chowk / Banikhet
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <h2>Adventure Awaits. Book Now!</h2>
        <button className="btn-primary" onClick={handleBooking}>Book Now</button>
      </section>
    </div>
  );
};

export default Home;
