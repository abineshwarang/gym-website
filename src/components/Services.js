import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import "../styles/Services.css";

// Import images
import personalTrainingImg from "../assets/personal-training.jpg";
import nutritionImg from "../assets/nutrition.jpg";
import yogaImg from "../assets/yoga.jpg";
import cardioImg from "../assets/images/cardio.jpg";
import facilitiesImg from "../assets/images/facilities.jpg";
import kidsSeniorImg from "../assets/images/kids-senior.jpeg";

// ✅ Move services array inside the file
const services = [
  {
    title: "Personal Training",
    image: personalTrainingImg,
    description:
      "One-on-one coaching with certified trainers to help you achieve your fitness goals faster.",
  },
  {
    title: "Nutrition & Diet Counseling",
    image: nutritionImg,
    description:
      "Get customized diet plans from professional nutritionists to complement your workout routine.",
  },
  {
    title: "Yoga & Meditation",
    image: yogaImg,
    description:
      "Relax, improve flexibility, and enhance mental well-being with guided yoga and meditation sessions.",
  },
  {
    title: "Cardio Training",
    image: cardioImg,
    description:
      "State-of-the-art treadmills, cycling, and HIIT workouts to boost endurance and heart health.",
  },
  {
    title: "Additional Facilities",
    image: facilitiesImg,
    description:
      "Sauna, steam rooms, lockers, and showers for a complete fitness experience.",
  },
  {
    title: "Kids & Senior Citizen Friendly Programs",
    image: kidsSeniorImg,
    description:
      "Specially designed workout plans for children and senior members to stay active and healthy.",
  },
];

const Services = () => {
  return (
    <div className="services-page">
      <Container>
        <h2 className="text-center mb-5 text-white">Our Services</h2>
        <Row>
          {services.map((service, index) => (
            <Col md={4} key={index} className="mb-4">
              <Card className="service-card">
                <Card.Img variant="top" src={service.image} alt={service.title} />
                <Card.Body>
                  <Card.Title>{service.title}</Card.Title>
                  <Card.Text>{service.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Services;

