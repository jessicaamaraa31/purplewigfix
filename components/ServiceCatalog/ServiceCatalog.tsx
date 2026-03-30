"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./ServiceCatalog.module.css";

type Category = "hair" | "nails" | "skin" | "spa";

interface Service {
  name: string;
  description: string;
  price: string;
}

const servicesByCategory: Record<Category, Service[]> = {
  hair: [
    { name: "Women's Cut & Style", description: "Precision cut, wash, blow-dry", price: "75" },
    { name: "Men's Cut", description: "Cut and styling", price: "45" },
    { name: "Color - Full", description: "Full head color application", price: "120" },
    { name: "Highlights", description: "Partial or full highlights", price: "95" },
    { name: "Hair Extensions", description: "Consultation and fitting", price: "From 200" },
  ],
  nails: [
    { name: "Classic Manicure", description: "Shape, cuticle care, polish", price: "35" },
    { name: "Gel Manicure", description: "Long-lasting gel polish", price: "50" },
    { name: "Classic Pedicure", description: "Soak, exfoliate, polish", price: "45" },
    { name: "Spa Pedicure", description: "Extended soak, massage, mask", price: "65" },
    { name: "Nail Art", description: "Custom designs", price: "From 15" },
  ],
  skin: [
    { name: "Signature Facial", description: "Cleanse, exfoliate, mask, moisturize", price: "90" },
    { name: "Anti-Aging Facial", description: "Targeted treatment", price: "120" },
    { name: "Chemical Peel", description: "Resurface and renew", price: "95" },
    { name: "Microdermabrasion", description: "Deep exfoliation", price: "85" },
    { name: "LED Light Therapy", description: "Add-on treatment", price: "35" },
  ],
  spa: [
    { name: "Swedish Massage", description: "60 minutes", price: "90" },
    { name: "Deep Tissue", description: "60 minutes", price: "100" },
    { name: "Body Wrap", description: "Detox or hydrating", price: "85" },
    { name: "Aromatherapy", description: "60 minutes", price: "95" },
    { name: "Couples Massage", description: "60 minutes each", price: "170" },
  ],
};

const categories: { id: Category; label: string }[] = [
  { id: "hair", label: "Hair" },
  { id: "nails", label: "Nails" },
  { id: "skin", label: "Skin" },
  { id: "spa", label: "Spa & Wellness" },
];

export default function ServiceCatalog() {
  const [active, setActive] = useState<Category>("hair");

  useEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash.slice(1) : "";
    if (hash && ["hair", "nails", "skin", "spa"].includes(hash)) {
      setActive(hash as Category);
    }
  }, []);

  return (
    <section className={styles.section} aria-labelledby="services-heading">
      <div className="container">
        <ScrollReveal animation="fadeUp">
          <h1 id="services-heading" className={styles.heading}>
            Our Services
          </h1>
          <p className={styles.subheading}>
            Browse our full menu. All services are performed by licensed professionals.
          </p>
        </ScrollReveal>
        <ScrollReveal animation="fadeUp">
          <div className={styles.tabs} role="tablist">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active === cat.id}
                aria-controls={`panel-${cat.id}`}
                id={`tab-${cat.id}`}
                className={`${styles.tab} ${active === cat.id ? styles.active : ""}`}
                onClick={() => setActive(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>
        <div className={styles.panels}>
          {categories.map((cat) => (
            <div
              key={cat.id}
              id={cat.id}
              role="tabpanel"
              aria-labelledby={`tab-${cat.id}`}
              className={`${styles.panel} ${active === cat.id ? styles.panelActive : ""}`}
              hidden={active !== cat.id}
            >
              <div className={styles.grid}>
                {servicesByCategory[cat.id].map((service) => (
                  <article key={service.name} className={styles.card}>
                    <h3 className={styles.name}>{service.name}</h3>
                    <p className={styles.description}>{service.description}</p>
                    <p className={styles.price}>From ${service.price}</p>
                    <Link href={`/contact#booking?service=${encodeURIComponent(service.name)}`} className={styles.link}>
                      Book Now
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className={styles.ctaWrap}>
          <Link href="/contact#booking" className={styles.cta}>
            Book Your Appointment
          </Link>
        </div>
      </div>
    </section>
  );
}
