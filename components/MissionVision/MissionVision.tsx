"use client";

import React from "react";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./MissionVision.module.css";

export default function MissionVision() {
  return (
    <section className={styles.section} aria-labelledby="mission-heading">
      <div className="container">
        <ScrollReveal animation="fadeUp">
          <h1 id="mission-heading" className={styles.heading}>
            Our Mission & Vision
          </h1>
          <div className={styles.content}>
            <p className={styles.lead}>
              At PURPLEWIGFIX, we are committed to delivering comprehensive beauty and wellness
              experiences that go beyond the surface. We believe every visit should be a
              sanctuary where you can unwind, rejuvenate, and leave feeling your absolute best.
            </p>
            <p className={styles.text}>
              Our vision is to be the premier destination for holistic beauty care, combining
              expert craftsmanship with a warm, inviting atmosphere. From hair and nails to
              skin and spa therapies, we offer a full spectrum of services designed to cater
              to your unique needs. We continuously evolve our offerings to bring you the
              latest techniques and premium products, ensuring you receive nothing but the best.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
