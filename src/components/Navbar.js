import React from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css"; // Ensure you have a CSS file for styling
import logo from "../assets/images/logo.png"; // Import your logo image

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo Section */}
        <Link to="/" className="navbar-logo">
          <img src={logo} alt="Grand Fitness Logo" />
        </Link>

        {/* Navigation Links */}
        <ul className="nav-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/membership">Membership</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
