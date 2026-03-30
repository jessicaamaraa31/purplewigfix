"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider/LanguageProvider";
import styles from "./Hero.module.css";

export default function Hero() {
  const { t } = useLanguage();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  useEffect(() => {
    setPrefersReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  return (
    <section className={styles.hero} aria-label="Hero section">
      <div className={styles.heroImage}>
        <Image
          src="/images/hero-overlay.png"
          alt="Stylish woman showcasing professional hair styling and beauty - PURPLEWIGFIX"
          fill
          sizes="100vw"
          priority
          className={styles.heroImg}
        />
        <div className={styles.overlay} />
      </div>
      <div className={styles.content}>
        <span
          className={`${styles.brand} ${isLoaded || prefersReducedMotion ? styles.animateIn : ""}`}
        >
          PURPLEWIGFIX
        </span>
        <h1
          className={`${styles.headline} ${isLoaded || prefersReducedMotion ? styles.animateIn : ""}`}
          style={{ transitionDelay: "80ms" }}
        >
          {t("hero", "headline")}
        </h1>
        <p
          className={`${styles.subtext} ${isLoaded || prefersReducedMotion ? styles.animateIn : ""}`}
          style={{ transitionDelay: "150ms" }}
        >
          {t("hero", "subtext")}
        </p>
        <Link
          href="/contact#booking"
          className={`${styles.cta} ${isLoaded || prefersReducedMotion ? styles.animateIn : ""}`}
          style={{ transitionDelay: "300ms" }}
        >
          {t("hero", "cta")}
        </Link>
      </div>
      <div className={styles.scrollIndicator}>
        <span className={styles.scrollDot} />
      </div>
    </section>
  );
}
