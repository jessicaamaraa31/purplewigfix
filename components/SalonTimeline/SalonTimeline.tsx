"use client";

import React from "react";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./SalonTimeline.module.css";

const milestones = [
  { year: "2018", title: "The Beginning", text: "PURPLEWIGFIX opens its doors with a focus on hair and nails." },
  { year: "2019", title: "Spa Expansion", text: "We added skin treatments and facial services to our offerings." },
  { year: "2021", title: "Wellness Suite", text: "Full spa and massage therapies launched for complete relaxation." },
  { year: "2023", title: "Today", text: "A full-service beauty destination with online booking and packages." },
];

export default function SalonTimeline() {
  return (
    <section className={styles.section} aria-labelledby="timeline-heading">
      <div className="container">
        <ScrollReveal animation="fadeUp">
          <h2 id="timeline-heading" className={styles.heading}>
            Our Journey
          </h2>
          <p className={styles.subheading}>
            From a small studio to a comprehensive beauty sanctuary.
          </p>
        </ScrollReveal>
        <div className={styles.timeline}>
          {milestones.map((item, index) => (
            <ScrollReveal key={item.year} animation="fadeUp" delay={index * 100}>
              <div className={styles.item}>
                <div className={styles.marker}>
                  <span className={styles.year}>{item.year}</span>
                </div>
                <div className={styles.content}>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.text}>{item.text}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
