import React, { useState } from "react";
import axios from "axios";
import "./ContactForm.css";


function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };


  const validateForm = () => {
    const { name, email, phone, message } = formData;

    if (!name || !email || !phone || !message) {
      setStatus("All fields are required!");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("Please enter a valid email address!");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setStatus("Submitting...");

    try {
      const response = await axios.post(
        "https://vernanbackend.ezlab.in/api/contact-us/",
        formData
      );

      if (response.status === 201) {
        setStatus(" Form Submitted Successfully!");
        setFormData({ name: "", email: "", phone: "", message: "" }); // clear form
      } else {
        setStatus("Something went wrong. Try again later.");
      }
    } catch (error) {
      console.error("API Error:", error);
      setStatus(" Submission failed. Please check your network or try again.");
    }
  };

  return (
    <div className="contact-container">
      <h2>Contact Form</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
        />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />

        <label>Phone:</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter your phone"
        />

        <label>Message:</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Enter your message"
        />

        <button type="submit">Submit</button>
      </form>

      <p
  className={
    status.includes("right") ? "success" :
    status.includes("wrong") ? "error" :
    status.includes("Submitting") ? "info" :
    ""
  }
>
  {status}
</p>

    </div>
  );
}

export default ContactForm;
