"use client";

import React from "react";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./VideoEmbed.module.css";

export default function VideoEmbed() {
  return (
    <section className={styles.section} aria-labelledby="video-heading">
      <div className="container">
        <ScrollReveal animation="fadeUp">
          <h2 id="video-heading" className={styles.heading}>
            Experience PURPLEWIGFIX
          </h2>
          <p className={styles.subheading}>
            Take a virtual tour of our salon and see what makes us special.
          </p>
        </ScrollReveal>
        <ScrollReveal animation="scale">
          <div className={styles.wrapper}>
            <iframe
              title="PURPLEWIGFIX salon experience video"
              src="https://player.vimeo.com/video/370756403?h=0e84e3e3e3"
              width="100%"
              height="100%"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className={styles.video}
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
