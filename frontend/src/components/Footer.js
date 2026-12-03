import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "../styles/Footer.css";
import gymLogo from "../assets/images/logo.png";

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="footer-top gy-4">
          <Col md={4} className="footer-logo-section">
            <img src={gymLogo} alt="Grand Fitness Logo" className="footer-logo" />
            <h4 className="footer-title">Grand Fitness</h4>
            <p className="footer-about">
              Transform your fitness journey with world-class training, top-notch equipment, and expert guidance. 
              Join us and achieve your fitness goals today!
            </p>
          </Col>

          <Col md={4}>
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Our Services</Link></li>
              <li><Link to="/membership">Membership</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </Col>

          <Col md={4}>
            <h4 className="footer-title">Contact Us</h4>
            <ul className="footer-contact">
              <li><FaMapMarkerAlt className="footer-icon" /> 10/2, Swami Sannathi St, Tiruppuvanam, Tamil Nadu 630611</li>
              <li><FaPhone className="footer-icon" /> <a href="tel:+919344016707">+91 93440 16707</a></li>
              <li><FaEnvelope className="footer-icon" /> <a href="mailto:amgabinesh@gmail.com">amgabinesh@gmail.com</a></li>
            </ul>

            <div className="footer-social">
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
              <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer"><FaYoutube /></a>
              <a href="https://wa.me/919344016707" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
            </div>
          </Col>
        </Row>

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
