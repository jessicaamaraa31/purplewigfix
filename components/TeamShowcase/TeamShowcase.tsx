"use client";

import React from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./TeamShowcase.module.css";

const team = [
  {
    name: "Amara Ben",
    role: "Founder & Lead Stylist",
    expertise: "Hair styling, color, extensions",
    image: "https://picsum.photos/400/500?random=team1",
  },
  {
    name: "Sophie Laurent",
    role: "Nail Technician",
    expertise: "Manicures, pedicures, nail art",
    image: "https://picsum.photos/400/500?random=team2",
  },
  {
    name: "Maya Johnson",
    role: "Licensed Aesthetician",
    expertise: "Facials, peels, skincare",
    image: "https://picsum.photos/400/500?random=team3",
  },
  {
    name: "Lina Chen",
    role: "Spa Therapist",
    expertise: "Massage, body treatments, wellness",
    image: "https://picsum.photos/400/500?random=team4",
  },
];

export default function TeamShowcase() {
  return (
    <section className={styles.section} aria-labelledby="team-heading">
      <div className="container">
        <ScrollReveal animation="fadeUp">
          <h2 id="team-heading" className={styles.heading}>
            Meet Our Team
          </h2>
          <p className={styles.subheading}>
            Skilled professionals dedicated to making you look and feel incredible.
          </p>
        </ScrollReveal>
        <div className={styles.grid}>
          {team.map((member, index) => (
            <ScrollReveal key={member.name} animation="scale" delay={index * 80}>
              <article className={styles.card}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    width={400}
                    height={500}
                    sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 25vw"
                    className={styles.image}
                  />
                </div>
                <div className={styles.content}>
                  <h3 className={styles.name}>{member.name}</h3>
                  <p className={styles.role}>{member.role}</p>
                  <p className={styles.expertise}>{member.expertise}</p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
