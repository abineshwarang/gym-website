import React from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import "../styles/Membership.css"; 

const Membership = () => {
  const navigate = useNavigate(); // Initialize navigate function

  return (
    <section className="membership-section">
      <div className="container">
        <div className="row justify-content-center">
          {/* 3 Months Plan */}
          <div className="col-md-4">
            <div className="plan-card">
              <h4 className="plan-title">Three Months Plan</h4>
              <div className="price-box">
                <h2>₹1800</h2>
                <p className="old-price">₹2100</p>
              </div>
              <ul className="benefits">
                <li>Access to All Equipment</li>
                <li>Friendly Fitness Trainer</li>
                <li>Free Vehicle Parking</li>
                <li>WhatsApp Group Updates</li>
              </ul>
              <button className="subscribe-btn" onClick={() => navigate("/contact")}>JOIN NOW</button>
            </div>
          </div>

          {/* 1 Year Plan */}
          <div className="col-md-4">
            <div className="plan-card">
              <h4 className="plan-title">One Year Plan</h4>
              <div className="price-box">
                <h2>₹5000</h2>
                <p className="old-price">₹8400</p>
              </div>
              <ul className="benefits">
                <li>1 Extra Month Free</li>
                <li>Access to All Equipment</li>
                <li>Friendly Fitness Trainer</li>
                <li>Free Vehicle Parking</li>
                <li>WhatsApp Group Updates</li>
              </ul>
              <button className="subscribe-btn" onClick={() => navigate("/contact")}>JOIN NOW</button>
            </div>
          </div>

          {/* 6 Months Plan */}
          <div className="col-md-4">
            <div className="plan-card">
              <h4 className="plan-title">Six Months Plan</h4>
              <div className="price-box">
                <h2>₹3500</h2>
                <p className="old-price">₹4200</p>
              </div>
              <ul className="benefits">
                <li>Access to All Equipment</li>
                <li>Friendly Fitness Trainer</li>
                <li>Free Vehicle Parking</li>
                <li>WhatsApp Group Updates</li>
              </ul>
              <button className="subscribe-btn" onClick={() => navigate("/contact")}>JOIN NOW</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Membership;
