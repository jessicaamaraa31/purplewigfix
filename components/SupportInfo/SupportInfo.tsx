"use client";

import React from "react";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./SupportInfo.module.css";

function PhoneIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

export default function SupportInfo() {
  return (
    <section className={styles.section} aria-labelledby="support-heading">
      <div className="container">
        <ScrollReveal animation="fadeUp">
          <h2 id="support-heading" className={styles.heading}>
            We Are Here to Help
          </h2>
          <div className={styles.grid}>
            <a href="tel:0558473713" className={styles.card}>
              <span className={styles.icon}>
                <PhoneIcon />
              </span>
              <span className={styles.label}>Phone</span>
              <span className={styles.value}>0558473713</span>
            </a>
            <a href="mailto:abenapurple66@gmail.com" className={styles.card}>
              <span className={styles.icon}>
                <EmailIcon />
              </span>
              <span className={styles.label}>Email</span>
              <span className={styles.value}>abenapurple66@gmail.com</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
