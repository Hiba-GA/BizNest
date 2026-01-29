import React from 'react';
import './Terms.css';

const Terms = () => {
  return (
    <div className="static-page-container">
      <div className="static-card">
        <h1 className="static-title">Terms and Conditions</h1>
        <p className="last-updated">Last Updated: January 2026</p>

        <section className="static-section">
          <h2>1. Introduction</h2>
          <p>
            By accessing BizNest, you agree to follow our community guidelines and 
            terms of service. Our platform is built on trust and professional business ethics.
          </p>
        </section>

        <section className="static-section">
          <h2>2. Vendor Responsibilities</h2>
          <p>
            All vendors must provide accurate product descriptions and maintain 
            high standards of service. Counterfeit products are strictly prohibited.
          </p>
        </section>

        <section className="static-section">
          <h2>3. Privacy & Security</h2>
          <p>
            Your data is protected under our secure encryption protocols. We do not 
            share personal information with third parties without explicit consent.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Terms;