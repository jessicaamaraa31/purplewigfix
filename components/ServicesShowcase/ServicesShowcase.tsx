"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./ServicesShowcase.module.css";

const services = [
  {
    title: "Hair Styling",
    description: "From precision cuts to transformative color, our stylists create looks that elevate your confidence.",
    image: "https://picsum.photos/600/400?random=hair",
    href: "/services#hair",
  },
  {
    title: "Nail Care",
    description: "Manicures, pedicures, and nail art by skilled technicians. Indulge in premium treatments.",
    image: "https://picsum.photos/600/400?random=nails",
    href: "/services#nails",
  },
  {
    title: "Skin Treatments",
    description: "Facials, peels, and personalized skincare rituals for a radiant, healthy complexion.",
    image: "https://picsum.photos/600/400?random=skin",
    href: "/services#skin",
  },
  {
    title: "Spa & Wellness",
    description: "Massage, body wraps, and relaxation therapies to restore balance and harmony.",
    image: "https://picsum.photos/600/400?random=spa",
    href: "/services#spa",
  },
];

export default function ServicesShowcase() {
  return (
    <section className={styles.section} aria-labelledby="services-heading">
      <div className="container">
        <ScrollReveal animation="fadeUp">
          <h2 id="services-heading" className={styles.heading}>
            Our Services
          </h2>
          <p className={styles.subheading}>
            Discover our full range of beauty and wellness treatments designed to pamper and transform.
          </p>
        </ScrollReveal>
        <div className={styles.grid}>
          {services.map((service, index) => (
            <ScrollReveal
              key={service.title}
              animation="scale"
              delay={index * 100}
            >
              <article className={styles.card}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={service.image}
                    alt={`${service.title} service at the salon`}
                    width={600}
                    height={400}
                    sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 25vw"
                    className={styles.image}
                  />
                </div>
                <div className={styles.content}>
                  <h3 className={styles.title}>{service.title}</h3>
                  <p className={styles.description}>{service.description}</p>
                  <Link href={service.href} className={styles.link}>
                    Learn More
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
