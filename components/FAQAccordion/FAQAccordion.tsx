"use client";

import React, { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./FAQAccordion.module.css";

const faqs = [
  {
    q: "Do I need to book in advance?",
    a: "We recommend booking in advance, especially for weekends and popular time slots. You can book online or call us at 0558473713.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Please cancel or reschedule at least 24 hours before your appointment. Late cancellations may be subject to a fee.",
  },
  {
    q: "Do you offer package deals?",
    a: "Yes, we offer several packages that combine multiple services at a discounted rate. Ask us about our Complete Glow and Spa Day packages.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept cash, credit cards, and mobile payments. A deposit may be required for certain services.",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className={styles.section} aria-labelledby="faq-heading">
      <div className="container">
        <ScrollReveal animation="fadeUp">
          <h2 id="faq-heading" className={styles.heading}>
            Frequently Asked Questions
          </h2>
        </ScrollReveal>
        <div className={styles.list}>
          {faqs.map((faq, index) => (
            <ScrollReveal key={index} animation="fadeUp" delay={index * 50}>
              <div
                className={`${styles.item} ${openIndex === index ? styles.open : ""}`}
              >
                <button
                  type="button"
                  className={styles.question}
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                >
                  <span>{faq.q}</span>
                  <span className={styles.icon} aria-hidden>
                    +
                  </span>
                </button>
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  className={styles.answerWrapper}
                >
                  <div className={styles.answer}>
                    <p>{faq.a}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
