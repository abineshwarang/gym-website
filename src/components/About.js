import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "../styles/About.css";

// Importing images
import aboutImage from "../assets/images/about-image.jpg.webp"; // Main Gym Image
import equipment1 from "../assets/images/equipment1.jpg"; // Equipment Image 1
import equipment2 from "../assets/images/equipment2.jpg"; // Equipment Image 2
import equipment3 from "../assets/images/equipment3.jpg"; // Equipment Image 3
import trainerImage from "../assets/images/trainer.jpg"; // Trainer Image

const About = () => {
  return (
    <div className="about-section">
      <Container>
        {/* About Grand Fitness Section */}
        <Row className="align-items-center">
          <Col md={6}>
            <h1 className="about-title">About <span>Grand Fitness</span></h1>
            <p className="about-text">
              At Grand Fitness, we believe in empowering individuals to achieve their health 
              and fitness goals. Our state-of-the-art facility, expert trainers, and personalized 
              workout plans ensure you stay motivated and see real results.
            </p>
            <p className="about-text">
              Whether you're a beginner or an advanced athlete, we provide the perfect environment 
              to transform your lifestyle. Join us and be a part of a thriving fitness community!
            </p>
            <div className="about-buttons">
              <Button className="join-btn" variant="primary" href="/membership">Get Membership</Button>
            </div>
          </Col>
          <Col md={6}>
            <img src={aboutImage} alt="Grand Fitness Gym" className="about-image" />
          </Col>
        </Row>

        {/* Gym Equipment Section */}
        <Row className="equipment-section">
          <Col md={12}>
            <h2 className="section-title">Our Gym Equipment</h2>
            <p className="section-subtext">
              We offer a variety of top-notch fitness equipment to help you achieve your goals.
            </p>
          </Col>

          <Col md={4}>
            <div className="equipment-card">
              <img src={equipment1} alt="Equipment 1" className="equipment-img" />
              <h4>Treadmills & Cardio</h4>
              <p>High-performance treadmills, ellipticals, and stationary bikes for ultimate cardio workouts.</p>
            </div>
          </Col>

          <Col md={4}>
            <div className="equipment-card">
              <img src={equipment2} alt="Equipment 2" className="equipment-img" />
              <h4>Strength Training</h4>
              <p>Free weights, dumbbells, barbells, and resistance machines for muscle building.</p>
            </div>
          </Col>

          <Col md={4}>
            <div className="equipment-card">
              <img src={equipment3} alt="Equipment 3" className="equipment-img" />
              <h4>Functional Training</h4>
              <p>Battle ropes, kettlebells, TRX, and sleds for endurance and agility.</p>
            </div>
          </Col>
        </Row>

        {/* Our Trainers Section */}
        <Row className="trainer-section align-items-center">
          <Col md={6}>
            <h2 className="section-title">Expert Trainers</h2>
            <p className="trainer-text">
              Our certified trainers are here to guide and support you throughout your fitness journey. 
              From strength training to customized workout plans, we ensure you stay on track.
            </p>
            <Button className="trainer-btn" variant="primary" href="/contact">Meet Our Trainers</Button>
          </Col>
          <Col md={6}>
            <img src={trainerImage} alt="Trainer" className="trainer-image" />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default About;

