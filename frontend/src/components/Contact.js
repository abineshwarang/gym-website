import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/Contact.css";
import { FaUser, FaPhone, FaEnvelope } from "react-icons/fa";
import { sendContactForm } from '../api/api';

const Contact = () => {
    const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" });
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setErrorMsg("");
        setSubmitted(false);

        try {
            const res = await sendContactForm(formData);
            if (res.success) {
                setSubmitted(true);
                setFormData({ name: "", phone: "", email: "", message: "" });
            } else {
                setErrorMsg(res.message || "Failed to send message. Please try again.");
            }
        } catch (err) {
            console.error("Submission error:", err);
            setErrorMsg(err.response?.data?.message || "Could not connect to the backend server. Make sure the backend is running.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5 mb-5">
            <h2 className="text-center text-warning">Contact Us</h2>
            
            {submitted && (
                <div className="alert alert-success text-center shadow-sm">
                    <strong>Success!</strong> Your message has been sent to our team and saved. Check your email inbox!
                </div>
            )}

            {errorMsg && (
                <div className="alert alert-danger text-center shadow-sm">
                    {errorMsg}
                </div>
            )}

            <div className="contact-form p-4 shadow rounded bg-light">
                <h4 className="text-center mb-3">Send us a message</h4>
                <form onSubmit={handleSubmit}>
                    <div className="input-group mb-3">
                        <span className="input-group-text"><FaUser /></span>
                        <input 
                            type="text" 
                            className="form-control" 
                            name="name" 
                            placeholder="Your Name" 
                            value={formData.name} 
                            onChange={handleChange} 
                            required 
                        />
                    </div>
                    <div className="input-group mb-3">
                        <span className="input-group-text"><FaPhone /></span>
                        <input 
                            type="tel" 
                            className="form-control" 
                            name="phone" 
                            placeholder="Your Phone Number" 
                            value={formData.phone} 
                            onChange={handleChange} 
                            required 
                        />
                    </div>
                    <div className="input-group mb-3">
                        <span className="input-group-text"><FaEnvelope /></span>
                        <input 
                            type="email" 
                            className="form-control" 
                            name="email" 
                            placeholder="Your Email" 
                            value={formData.email} 
                            onChange={handleChange} 
                            required 
                        />
                    </div>
                    <textarea 
                        className="form-control mb-3" 
                        name="message" 
                        placeholder="Your Message" 
                        rows="4" 
                        value={formData.message} 
                        onChange={handleChange} 
                        required
                    ></textarea>

                    <button type="submit" className="btn btn-warning w-100" disabled={loading}>
                        {loading ? "Sending Message..." : "Send Message"}
                    </button>
                </form>
            </div>

            <div className="text-center mt-4">
                <a href="https://wa.me/919344016707?text=Hello%2C%20I%20want%20to%20inquire%20about%20your%20gym%20services." className="btn btn-success" target="_blank" rel="noopener noreferrer">
                    Contact Us on WhatsApp
                </a>
            </div>

            <div className="text-center mt-5">
                <h4 className="text-warning">Our Gym Location</h4>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3931.2667723975183!2d78.2575738!3d9.8279471!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00dd0032f9a08d%3A0xf6e8359d57d09c6e!2sGrand%20fitness!5e0!3m2!1sen!2sin!4v1740054040627!5m2!1sen!2sin" 
                    width="100%" height="400" style={{ border: "0" }} allowFullScreen="" loading="lazy" title="Gym Location"></iframe>
            </div>
        </div>
    );
};

export default Contact;
