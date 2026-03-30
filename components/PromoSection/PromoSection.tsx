"use client";

import React from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./PromoSection.module.css";

export default function PromoSection() {
  return (
    <section className={styles.section} aria-labelledby="promo-heading">
      <div className="container">
        <ScrollReveal animation="fadeUp">
          <div className={styles.banner}>
            <h2 id="promo-heading" className={styles.heading}>
              Beauty Package Deals
            </h2>
            <p className={styles.text}>
              Combine hair, nails, and a facial for the ultimate pampering day. Save 15% when you book our Complete Glow package.
            </p>
            <Link href="/contact#booking" className={styles.cta}>
              Book Now
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
