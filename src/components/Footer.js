import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "../styles/Footer.css";
import gymLogo from "../assets/images/logo.png"; // Ensure you have your gym logo in the assets folder

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="footer-top">
          {/* Logo and About Section */}
          <Col md={4} className="footer-logo-section">
            <img src={gymLogo} alt="Grand Fitness Logo" className="footer-logo" />
            <h4 className="footer-title">Grand Fitness</h4>
            <p className="footer-about">
              Transform your fitness journey with world-class training, top-notch equipment, and expert guidance. 
              Join us and achieve your fitness goals today!
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={4}>
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/services">Our Services</a></li>
              <li><a href="/membership">Membership</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>
          </Col>

          {/* Contact & Social Media */}
          <Col md={4}>
            <h4 className="footer-title">Contact Us</h4>
            <ul className="footer-contact">
              <li><FaMapMarkerAlt className="footer-icon" /> 10/2, Swami Sannathi St, Tiruppuvanam, Tamil Nadu 630611</li>
              <li><FaPhone className="footer-icon" /> <a href="tel:+919876543210">+91 98765 43210</a></li>
              <li><FaEnvelope className="footer-icon" /> <a href="mailto:info@grandfitness.com">info@grandfitness.com</a></li>
            </ul>

            {/* Social Media Icons */}
            <div className="footer-social">
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
              <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer"><FaYoutube /></a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
            </div>
          </Col>
        </Row>

        {/* Copyright */}
        <Row className="footer-bottom">
          <Col md={12} className="text-center">
            <p>© 2025 Grand Fitness. All Rights Reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;

