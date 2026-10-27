"use client";

import { useState } from "react";
import { servicesData } from "@/data/servicesData";
import { IconArrowRight } from "./Icons";
import styles from "./ContactForm.module.css";

export default function ContactForm({ initialService = "" }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: initialService || "Business Website Development",
    budget: "",
    message: "",
    consent: true,
    website_hp: "", // Honeypot field
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Submission failed. Please try again.");
      }

      setStatus({
        type: "success",
        message: data.message || "Thank you! Your enquiry has been received successfully.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: initialService || "Business Website Development",
        budget: "",
        message: "",
        consent: true,
        website_hp: "",
      });
    } catch (err) {
      setStatus({
        type: "error",
        message: err.message || "Something went wrong. Please email us directly at primedevelopersolution@gmail.com",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.formWrapper}>
      {status.message && (
        <div
          className={`${styles.alert} ${
            status.type === "success" ? styles.alertSuccess : styles.alertError
          }`}
          role="alert"
        >
          {status.type === "success" ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          )}
          <span>{status.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Honeypot field (hidden from humans, catches automated bots) */}
        <input
          type="text"
          name="website_hp"
          value={formData.website_hp}
          onChange={handleChange}
          tabIndex="-1"
          autoComplete="off"
          className={styles.honeypot}
          aria-hidden="true"
        />

        <div className={styles.formGrid}>
          {/* Full Name */}
          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>
              Your Name <span className={styles.required}>*</span>
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Rahul Sharma or John Miller"
              required
              className={styles.input}
            />
          </div>

          {/* Business Email */}
          <div className={styles.formGroup}>
            <label htmlFor="email" className={styles.label}>
              Business Email <span className={styles.required}>*</span>
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@company.com"
              required
              className={styles.input}
            />
          </div>

          {/* Phone Number */}
          <div className={styles.formGroup}>
            <label htmlFor="phone" className={styles.label}>
              Phone Number <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>(Optional)</span>
            </label>
            <input
              id="phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className={styles.input}
            />
          </div>

          {/* Company Name */}
          <div className={styles.formGroup}>
            <label htmlFor="company" className={styles.label}>
              Company / Business Name <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>(Optional)</span>
            </label>
            <input
              id="company"
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Acme Industrial Ltd."
              className={styles.input}
            />
          </div>

          {/* Service of Interest */}
          <div className={styles.formGroup}>
            <label htmlFor="service" className={styles.label}>
              Service of Interest <span className={styles.required}>*</span>
            </label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className={styles.select}
            >
              {servicesData.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
              <option value="Custom Project Consultation">Custom Project Consultation</option>
            </select>
          </div>

          {/* Budget Range */}
          <div className={styles.formGroup}>
            <label htmlFor="budget" className={styles.label}>
              Estimated Project Budget <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>(Optional)</span>
            </label>
            <select
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className={styles.select}
            >
              <option value="">Select an approximate range</option>
              <option value="Flexible / Needs Estimation">Flexible / Needs Consultation</option>
              <option value="Tier 1 (Small Business / Starter Website)">Starter / Business Landing Page</option>
              <option value="Tier 2 (Full Corporate Website / SEO Package)">Complete Corporate Web Platform</option>
              <option value="Tier 3 (Custom Web Application / Headless E-commerce)">Custom Web App / E-commerce Platform</option>
              <option value="Enterprise / Ongoing Monthly Retainer">Enterprise / Ongoing Technical Support</option>
            </select>
          </div>

          {/* Project Description */}
          <div className={`${styles.formGroup} ${styles.fullWidth}`}>
            <label htmlFor="message" className={styles.label}>
              Project Scope & Requirements <span className={styles.required}>*</span>
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Briefly describe your objectives, target audience, specific features needed, or current website challenges..."
              required
              rows={4}
              className={styles.textarea}
            />
          </div>

          {/* Privacy Consent */}
          <div className={`${styles.formGroup} ${styles.fullWidth}`}>
            <label className={styles.consentRow}>
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
                required
                className={styles.checkbox}
              />
              <span>
                I agree to allow Prime Developer Solution to store and process my submitted contact details solely for responding to this project enquiry according to the{" "}
                <a href="/privacy-policy" target="_blank" style={{ color: "var(--color-primary)", textDecoration: "underline" }}>
                  Privacy Policy
                </a>.
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <div className={`${styles.formGroup} ${styles.fullWidth}`}>
            <button
              type="submit"
              disabled={loading}
              className={`btn btn-primary ${styles.submitBtn}`}
            >
              {loading ? (
                <span>Sending Enquiry...</span>
              ) : (
                <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                  Submit Project Enquiry <IconArrowRight size={16} />
                </span>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
