import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="static-page-container">
      <div className="static-card">
        <h1 className="static-title">About BizNest</h1>
        <p className="static-subtitle">Where Business Meets Growth</p>
        
        <section className="static-section">
          <h2>Our Mission</h2>
          <p>
            BizNest is a premier multi-vendor marketplace designed to empower local businesses 
            and provide a seamless shopping experience for customers. We believe in building 
            a "nest" where every business, small or large, can grow and thrive.
          </p>
        </section>

        <section className="static-section">
          <h2>Why Choose Us?</h2>
          <ul>
            <li>Verified local vendors with high-quality products.</li>
            <li>Secure and fast authentication system.</li>
            <li>A dedicated platform for growth and business scalability.</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default About;