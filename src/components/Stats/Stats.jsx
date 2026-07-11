import React from "react";
import "./Stats.css";

function Stats() {
  return (
    <section className="stats">
      <div className="stat-card">
        <h2>10,000+</h2>
        <p>Happy Couples</p>
      </div>

      <div className="stat-card">
        <h2>5,000+</h2>
        <p>Verified Vendors</p>
      </div>

      <div className="stat-card">
        <h2>50+</h2>
        <p>Cities Covered</p>
      </div>

      <div className="stat-card">
        <h2>4.9★</h2>
        <p>Customer Rating</p>
      </div>
    </section>
  );
}

export default Stats;