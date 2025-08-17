import React from 'react';
import './About.css'; // Custom CSS file

const About = () => {
  return (
    <div className="about-container">
      <section className="about-hero">
        <h1>About DriveNow with Bawa</h1>
        <p>Experience Freedom on Four Wheels</p>
      </section>

      <section className="about-mission">
        <h2>Our Mission</h2>
        <p>
          At DriveNow with Bawa, we aim to make jeep travel accessible, enjoyable, and reliable for everyone.
          Whether you're exploring hills, deserts, or highways — we've got the perfect jeep for your journey.
        </p>
      </section>

      <section className="about-highlights">
        <h2>What Sets Us Apart</h2>
        <div className="highlight-grid">
          <div className="highlight-box">
            <h3>🚗 50+ Jeeps</h3>
            <p>Wide variety of jeeps for every terrain and style.</p>
          </div>
          <div className="highlight-box">
            <h3>🗺️ 10+ Locations</h3>
            <p>Covering major cities and tourist spots across India.</p>
          </div>
          <div className="highlight-box">
            <h3>🧑‍🤝‍🧑 1000+ Customers</h3>
            <p>Trusted by happy customers all over the country.</p>
          </div>
          <div className="highlight-box">
            <h3>🛠️ 24/7 Support</h3>
            <p>Round-the-clock assistance for your safety and peace.</p>
          </div>
        </div>
      </section>
      <section className="about-expansion">
  <h2>Expanding Beyond Jeeps</h2>
  <p>
    DriveNow with Bawa started as a dedicated jeep rental service for thrill-seekers who love off-road adventures.
    But with your growing trust and demand, we’ve expanded our fleet to include powerful, feature-packed SUVs.
    Whether it’s a weekend getaway or a long-distance road trip — our new SUV lineup ensures both power and comfort
    without compromising the spirit of freedom. Experience the road like never before.
  </p>
</section>
<section className="about-journey">
  <h2>Our Journey</h2>
  <p>
    What began as a small jeep rental initiative among friends has now turned into a trusted name in off-road and luxury travel.
    From muddy trails to smooth highways, our rides have traveled with thousands of customers — delivering freedom, thrill,
    and unforgettable memories across India. We’re just getting started.
  </p>
</section>
<section className="about-whyus">
  <h2>Why Choose DriveNow with Bawa?</h2>
  <ul>
    <li>🚙 Wide range of Jeeps & SUVs</li>
    <li>🔧 Well-maintained and performance-checked vehicles</li>
    <li>💯 Transparent pricing, no hidden charges</li>
    <li>🌟 24/7 Customer Support</li>
    <li>🛡️ Travel-ready with proper insurance & documents</li>
  </ul>
</section>
<section className="about-trust">
  <h2>Trusted by Explorers Across North India</h2>
  <p>
    Our fleet has powered road trips across Shimla, Manali, Leh, Spiti Valley, and beyond. Whether you're a solo explorer,
    a group of adventurers, or a family on vacation — DriveNow with Bawa is the name riders trust to conquer every terrain.
  </p>
</section>
<section className="about-team">
  <h2>Meet the People Behind the Drive</h2>
  <p>
    We’re more than a rental company — we’re a team of travel lovers, mechanics, designers, and customer support champions.
    Every person at DriveNow with Bawa shares the same mission — to make your next ride smooth, exciting, and memorable.
  </p>
</section>
<section className="about-testimonials">
  <h2>What Our Customers Say</h2>
  <blockquote>
    "Best rental experience ever. The jeep was in top condition, and the trip to Spiti was unforgettable!" – Rajveer S.
  </blockquote>
  <blockquote>
    "Loved the new SUV fleet! Comfortable, powerful, and stylish. Highly recommended!" – Simran K.
  </blockquote>
</section>




      <section className="about-cta">
        <h2>Ready to Drive?</h2>
        <p>Discover our jeeps and plan your next adventure with DriveNow with Bawa!</p>
        <a href="/explore" className="explore-btn">Explore Now</a>
      </section>

      <section className="about-restrictions">
        <h2>🔒 Rental Restrictions</h2>
        <ul>
          <li>Minimum driver age must be 21 years with valid license.</li>
          <li>Original ID proof required at the time of vehicle pickup.</li>
          <li>Off-roading is strictly prohibited unless authorized.</li>
          <li>Late return may attract additional charges.</li>
          <li>No smoking or alcohol consumption inside the jeep.</li>
          <li>Fuel charges are not included in rental price.</li>
          <li>Jeep must be returned in clean and undamaged condition.</li>
        </ul>
      </section>
    </div>
  );
};

export default About;
