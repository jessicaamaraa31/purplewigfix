"use client";

import React from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./CTABanner.module.css";

export default function CTABanner() {
  return (
    <section className={styles.section} aria-labelledby="cta-heading">
      <div className="container">
        <ScrollReveal animation="fadeUp">
          <div className={styles.banner}>
            <h2 id="cta-heading" className={styles.heading}>
              Discover Our Salon Packages
            </h2>
            <p className={styles.text}>
              Save more with our exclusive bundles. Combine hair, nails, and spa services
              for a complete beauty experience at a special rate.
            </p>
            <Link href="/contact#booking" className={styles.cta}>
              Get Your Offer
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
