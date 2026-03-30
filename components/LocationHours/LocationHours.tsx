"use client";

import React from "react";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./LocationHours.module.css";

export default function LocationHours() {
  return (
    <section className={styles.section} aria-labelledby="location-heading">
      <div className="container">
        <div className={styles.wrapper}>
          <ScrollReveal animation="fadeRight">
            <div className={styles.info}>
              <h2 id="location-heading" className={styles.heading}>
                Location & Hours
              </h2>
              <address className={styles.address}>
                <p>123 Beauty Lane</p>
                <p>Downtown District</p>
                <p>City, 12345</p>
              </address>
              <div className={styles.hours}>
                <h3>Operating Hours</h3>
                <dl>
                  <dt>Monday - Friday</dt>
                  <dd>9:00 AM - 8:00 PM</dd>
                  <dt>Saturday</dt>
                  <dd>9:00 AM - 6:00 PM</dd>
                  <dt>Sunday</dt>
                  <dd>10:00 AM - 4:00 PM</dd>
                </dl>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal animation="fadeLeft">
            <div className={styles.mapWrapper}>
              <iframe
                title="Salon location on map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.184133376657!2d-73.98715992364917!3d40.748441271388705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
