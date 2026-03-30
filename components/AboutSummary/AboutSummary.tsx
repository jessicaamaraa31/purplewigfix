"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./AboutSummary.module.css";

export default function AboutSummary() {
  return (
    <section className={styles.section} aria-labelledby="about-heading">
      <div className="container">
        <div className={styles.wrapper}>
          <ScrollReveal animation="fadeRight">
            <div className={styles.imageWrapper}>
              <Image
                src="https://picsum.photos/600/750?random=salon"
                alt="Elegant interior of PURPLEWIGFIX beauty salon with modern design"
                width={600}
                height={750}
                sizes="(max-width: 768px) 100vw, 50vw"
                className={styles.image}
              />
            </div>
          </ScrollReveal>
          <ScrollReveal animation="fadeLeft">
            <div className={styles.content}>
              <h2 id="about-heading" className={styles.heading}>
                Our Story
              </h2>
              <p className={styles.text}>
                PURPLEWIGFIX was born from a passion for helping people feel their best.
                We believe beauty is not just about appearance but about confidence,
                self-care, and the joy of feeling truly cared for.
              </p>
              <p className={styles.text}>
                Our full-service salon brings together expert stylists, nail technicians,
                aestheticians, and wellness therapists under one roof. Whether you seek
                a transformative haircut, a relaxing facial, or a complete spa day, we
                are here to create an experience tailored just for you.
              </p>
              <Link href="/about" className={styles.link}>
                Learn More About Us
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
