"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./TestimonialsCarousel.module.css";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Hair Client",
    content: "The best salon experience I have ever had. My stylist understood exactly what I wanted and delivered beyond my expectations.",
    rating: 5,
    image: "https://picsum.photos/100/100?random=1",
  },
  {
    name: "Emma Thompson",
    role: "Nail Client",
    content: "Their nail art is incredible. Always leaving with perfectly manicured nails and a smile. The atmosphere is so relaxing.",
    rating: 5,
    image: "https://picsum.photos/100/100?random=2",
  },
  {
    name: "Jessica Laurent",
    role: "Skincare Client",
    content: "The facials here have transformed my skin. The aestheticians are knowledgeable and the products they use are top quality.",
    rating: 5,
    image: "https://picsum.photos/100/100?random=3",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className={styles.stars} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`${styles.star} ${i < count ? styles.filled : ""}`}
          aria-hidden
        >
          &#9733;
        </span>
      ))}
    </div>
  );
}

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.section} aria-labelledby="testimonials-heading">
      <div className="container">
        <ScrollReveal animation="fadeUp">
          <h2 id="testimonials-heading" className={styles.heading}>
            What Our Clients Say
          </h2>
          <p className={styles.subheading}>
            Real experiences from real clients who trust us with their beauty and wellness.
          </p>
        </ScrollReveal>
        <ScrollReveal animation="scale">
          <div className={styles.carousel}>
            <div
              className={styles.track}
              style={{
                transform: `translateX(-${current * 100}%)`,
              }}
            >
              {testimonials.map((t) => (
                <div key={t.name} className={styles.slide}>
                  <blockquote className={styles.quote}>
                    <StarRating count={t.rating} />
                    <p className={styles.content}>&ldquo;{t.content}&rdquo;</p>
                    <footer className={styles.footer}>
                      <Image
                        src={t.image}
                        alt=""
                        width={56}
                        height={56}
                        className={styles.avatar}
                      />
                      <div>
                        <cite className={styles.name}>{t.name}</cite>
                        <span className={styles.role}>{t.role}</span>
                      </div>
                    </footer>
                  </blockquote>
                </div>
              ))}
            </div>
            <div className={styles.dots} role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`${styles.dot} ${i === current ? styles.active : ""}`}
                  onClick={() => setCurrent(i)}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
