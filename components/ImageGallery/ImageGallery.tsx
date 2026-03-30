"use client";

import React, { useState } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./ImageGallery.module.css";

const images = [
  { src: "https://picsum.photos/800/600?random=g1", alt: "Salon interior with modern styling stations" },
  { src: "https://picsum.photos/800/600?random=g2", alt: "Nail care station with polish display" },
  { src: "https://picsum.photos/800/600?random=g3", alt: "Relaxing spa treatment room" },
  { src: "https://picsum.photos/800/600?random=g4", alt: "Hair styling in progress" },
  { src: "https://picsum.photos/800/600?random=g5", alt: "Facial treatment setup" },
  { src: "https://picsum.photos/800/600?random=g6", alt: "Salon reception area" },
];

export default function ImageGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  return (
    <section className={styles.section} aria-labelledby="gallery-heading">
      <div className="container">
        <ScrollReveal animation="fadeUp">
          <h2 id="gallery-heading" className={styles.heading}>
            Our Space
          </h2>
          <p className={styles.subheading}>
            Take a glimpse inside our luxury salon and spa.
          </p>
        </ScrollReveal>
        <div className={styles.grid}>
          {images.map((img, index) => (
            <ScrollReveal key={index} animation="scale" delay={index * 80}>
              <button
                type="button"
                className={styles.thumbnail}
                onClick={() => openLightbox(index)}
                aria-label={`View ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={400}
                  height={300}
                  sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
                  className={styles.image}
                />
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>
      {lightboxIndex !== null && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          onClick={closeLightbox}
        >
          <button
            type="button"
            className={styles.close}
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[lightboxIndex].src}
              alt={images[lightboxIndex].alt}
              width={1200}
              height={800}
              className={styles.lightboxImage}
            />
          </div>
        </div>
      )}
    </section>
  );
}
