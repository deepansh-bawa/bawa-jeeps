import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import './Booking.css';

const Booking = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const jeepName = queryParams.get('jeep');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pickup: '',
    date: '',
    time: ''
  });

  const [submitted, setSubmitted] = useState(false); 

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking Details:", {
      jeep: jeepName,
      ...formData
    });
    setSubmitted(true); 
  };

  return (
    <div className="booking-container">
      <h1>Booking Page</h1>
      {jeepName ? (
        <>
          <p className="jeep-name">You selected: {jeepName}</p>
          {!submitted ? (
            <form onSubmit={handleSubmit} className="booking-form">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="pickup"
                placeholder="Pickup Location"
                value={formData.pickup}
                onChange={handleChange}
                required
              />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              />
              <button type="submit">Confirm Booking</button>
            </form>
          ) : (
            <div className="thank-you-message">
              <h2>🎉 Thank you for booking!</h2>
              <p>We’ll contact you shortly for confirmation.</p>
            </div>
          )}
        </>
      ) : (
        <p>No Jeep selected. Please go back and choose one.</p>
      )}
    </div>
  );
};

export default Booking;
