"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./BeforeAfterSlider.module.css";

export default function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, x)));
  };

  const handleTouch = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.touches[0].clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, x)));
  };

  return (
    <section className={styles.section} aria-labelledby="beforeafter-heading">
      <div className="container">
        <ScrollReveal animation="fadeUp">
          <h2 id="beforeafter-heading" className={styles.heading}>
            See the Transformation
          </h2>
          <p className={styles.subheading}>
            Before and after examples of our hair and nail work.
          </p>
        </ScrollReveal>
        <ScrollReveal animation="scale">
          <div
            ref={containerRef}
            className={styles.slider}
            onMouseMove={handleMove}
            onTouchMove={handleTouch}
            onMouseLeave={() => setSliderPos(50)}
            role="img"
            aria-label="Before and after hair styling comparison"
          >
            <div className={styles.before}>
              <Image
                src="https://picsum.photos/800/500?random=before"
                alt="Before treatment"
                fill
                sizes="(max-width: 768px) 100vw, 800px"
              />
              <span className={styles.label}>Before</span>
            </div>
            <div
              className={styles.after}
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <Image
                src="https://picsum.photos/800/500?random=after"
                alt="After treatment"
                fill
                sizes="(max-width: 768px) 100vw, 800px"
              />
              <span className={styles.label}>After</span>
            </div>
            <div
              className={styles.handle}
              style={{ left: `${sliderPos}%` }}
              aria-hidden
            >
              <div className={styles.handleLine} />
              <div className={styles.handleCircle} />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
