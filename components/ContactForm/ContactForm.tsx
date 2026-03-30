"use client";

import React, { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./ContactForm.module.css";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (data: Record<string, string>) => {
    const err: Record<string, string> = {};
    if (!data.name?.trim()) err.name = "Name is required";
    if (!data.email?.trim()) err.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) err.email = "Invalid email";
    if (!data.message?.trim()) err.message = "Message is required";
    return err;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data: Record<string, string> = {};
    formData.forEach((v, k) => (data[k] = String(v)));
    const err = validate(data);
    setErrors(err);
    if (Object.keys(err).length > 0) return;
    setStatus("success");
    form.reset();
  };

  return (
    <section className={styles.section} aria-labelledby="form-heading">
      <div className="container">
        <ScrollReveal animation="fadeUp">
          <h1 id="form-heading" className={styles.heading}>
            Get in Touch
          </h1>
          <p className={styles.subheading}>
            Have a question or want to inquire about our services? Send us a message.
          </p>
        </ScrollReveal>
        <ScrollReveal animation="fadeUp">
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                aria-required="true"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <span id="name-error" className={styles.error} role="alert">
                  {errors.name}
                </span>
              )}
            </div>
            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <span id="email-error" className={styles.error} role="alert">
                  {errors.email}
                </span>
              )}
            </div>
            <div className={styles.field}>
              <label htmlFor="service">Service Inquiry</label>
              <select id="service" name="service">
                <option value="">Select a service</option>
                <option value="hair">Hair</option>
                <option value="nails">Nails</option>
                <option value="skin">Skin</option>
                <option value="spa">Spa & Wellness</option>
                <option value="general">General</option>
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                aria-required="true"
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && (
                <span id="message-error" className={styles.error} role="alert">
                  {errors.message}
                </span>
              )}
            </div>
            {status === "success" && (
              <p className={styles.success} role="status">
                Thank you! Your message has been sent. We will get back to you soon.
              </p>
            )}
            <button type="submit" className={styles.submit}>
              Send Message
            </button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
