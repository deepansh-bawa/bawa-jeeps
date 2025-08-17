

import React from "react";
import "./Contact.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="contact-page">
      <h2 className="contact-heading">Contact Us</h2>
      <div className="contact-container">
        <div className="contact-info">
          <div className="info-box">
            <FaPhoneAlt className="icon" />
            <p>+91 9729710659</p>
          </div>
          <div className="info-box">
            <FaEnvelope className="icon" />
            <p>support@drivenowbawa.com</p>
          </div>
          <div className="info-box">
            <FaMapMarkerAlt className="icon" />
            <p>pinjore dis panchkula</p>
          </div>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" required />
          <textarea rows="5" placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>

      <div className="map-section">
        <iframe
          title="DriveNow Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.251674038847!2d76.70903827538677!3d30.70944578875851!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390feecb4cf91d2b%3A0x4b354dc5b06d7b70!2sSector%2070%2C%20Sahibzada%20Ajit%20Singh%20Nagar%2C%20Punjab%20160110!5e0!3m2!1sen!2sin!4v1710759941813"
          width="100%"
          height="300"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
