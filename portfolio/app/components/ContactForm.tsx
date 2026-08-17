"use client";

import { useState, FormEvent, ChangeEvent } from "react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactForm() {
  // 1. Controlled State: React is the single source of truth for input values
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  // State for error messages
  const [errors, setErrors] = useState<FormErrors>({});

  // State for success feedback message
  const [successMessage, setSuccessMessage] = useState<string>("");

  // 2. onChange Handler: captures user typing and updates state
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    // Update form data state dynamically based on field name
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    // Clear field error when user begins typing again
    if (errors[name as keyof FormErrors]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: undefined,
      }));
    }
  };

  // 3. Validation Logic (without external libraries)
  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    // Validate Name
    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    // Validate Email
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else {
      // Basic Email regex pattern check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = "Please enter a valid email address.";
      }
    }

    // Validate Message
    if (!formData.message.trim()) {
      newErrors.message = "Please enter a message.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 4. onSubmit Handler
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    // Prevent default browser behavior (full page reload)
    e.preventDefault();

    setSuccessMessage("");

    if (validate()) {
      // Success response display
      setSuccessMessage("Thanks! This demo form is working locally.");

      // Reset form input values
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form" noValidate>
      {successMessage && (
        <div className="form-alert form-alert--success" role="status">
          {successMessage}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="name" className="form-label">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`form-input ${errors.name ? "form-input--error" : ""}`}
          placeholder="Your name"
        />
        {errors.name && <p className="form-error">{errors.name}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="email" className="form-label">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`form-input ${errors.email ? "form-input--error" : ""}`}
          placeholder="your.email@example.com"
        />
        {errors.email && <p className="form-error">{errors.email}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="message" className="form-label">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          className={`form-input ${errors.message ? "form-input--error" : ""}`}
          placeholder="Write your message here..."
        />
        {errors.message && <p className="form-error">{errors.message}</p>}
      </div>

      <button type="submit" className="form-submit-btn">
        Send message
      </button>
    </form>
  );
}
