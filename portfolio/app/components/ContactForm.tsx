"use client";

import { useState } from "react";

interface ValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
    fieldErrors?: ValidationErrors;
  } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear field error when editing
    if (status?.fieldErrors?.[name as keyof ValidationErrors]) {
      setStatus((prev) =>
        prev
          ? {
              ...prev,
              fieldErrors: {
                ...prev.fieldErrors,
                [name]: undefined,
              },
            }
          : null
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log("API Response JSON:", data);

      if (response.ok && data.success) {
        setStatus({
          type: "success",
          message: data.message || "Message received successfully!",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: data.error || "Validation failed. Please check the inputs below.",
          fieldErrors: data.details,
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "An unexpected network error occurred. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      {status?.message && (
        <div
          className={`form-alert form-alert--${status.type}`}
          role="alert"
        >
          {status.message}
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
          disabled={isSubmitting}
          placeholder="Your name"
          className={`form-input ${status?.fieldErrors?.name ? "form-input--error" : ""}`}
        />
        {status?.fieldErrors?.name && (
          <span className="field-error">{status.fieldErrors.name}</span>
        )}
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
          disabled={isSubmitting}
          placeholder="your.email@example.com"
          className={`form-input ${status?.fieldErrors?.email ? "form-input--error" : ""}`}
        />
        {status?.fieldErrors?.email && (
          <span className="field-error">{status.fieldErrors.email}</span>
        )}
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
          disabled={isSubmitting}
          placeholder="Write your message here..."
          className={`form-input form-textarea ${status?.fieldErrors?.message ? "form-input--error" : ""}`}
        />
        {status?.fieldErrors?.message && (
          <span className="field-error">{status.fieldErrors.message}</span>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="form-submit-btn"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
