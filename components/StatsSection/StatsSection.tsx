"use client";

import React, { useEffect, useRef, useState } from "react";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./StatsSection.module.css";

const stats = [
  { value: 5, suffix: "+", label: "Years of Excellence" },
  { value: 15, suffix: "K+", label: "Happy Clients" },
  { value: 4, suffix: "", label: "Beauty Categories" },
  { value: 100, suffix: "%", label: "Satisfaction Focus" },
];

function AnimatedCounter({
  target,
  suffix,
  duration = 2000,
  isVisible,
}: {
  target: number;
  suffix: string;
  duration?: number;
  isVisible: boolean;
}) {
  const [count, setCount] = useState(0);
  const startTime = useRef<number | null>(null);

  useEffect(() => {
    if (!isVisible) return;

    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp;
      const elapsed = timestamp - startTime.current;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [target, duration, isVisible]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

function StatCard({
  value,
  suffix,
  label,
  isVisible,
}: {
  value: number;
  suffix: string;
  label: string;
  isVisible: boolean;
}) {
  return (
    <div className={styles.card}>
      <div className={styles.value}>
        <AnimatedCounter target={value} suffix={suffix} isVisible={isVisible} />
      </div>
      <p className={styles.label}>{label}</p>
    </div>
  );
}

export default function StatsSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section className={styles.section} aria-labelledby="stats-heading">
      <div className="container" ref={ref}>
        <ScrollReveal animation="fadeUp">
          <h2 id="stats-heading" className={styles.heading}>
            Our Impact
          </h2>
        </ScrollReveal>
        <div className={styles.grid}>
          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
