import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../styles/HeroSection.css";
import heroImage from "../assets/images/hero.png";

const HeroSection = () => {
  return (
    <div className="hero-section">
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <h1 className="hero-title">Unleash Your Strength at <span>Grand Fitness</span></h1>
            <p className="hero-text">
              Transform your body, mind, and lifestyle with our state-of-the-art equipment,
              expert trainers, and a motivating environment. Join us today and take the first step
              towards a healthier you!
            </p>
            <div className="hero-buttons">
              <Button as={Link} to="/membership" className="join-btn" variant="primary">Join Now</Button>
              <Button as={Link} to="/about" className="explore-btn" variant="outline-light">Learn More</Button>
            </div>
          </Col>
          <Col md={6}>
            <img src={heroImage} alt="Grand Fitness Gym" className="hero-image" />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default HeroSection;
