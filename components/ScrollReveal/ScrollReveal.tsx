"use client";

import React, { ReactNode, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./ScrollReveal.module.css";

type AnimationType = "fadeUp" | "fadeLeft" | "fadeRight" | "scale" | "blur";

interface ScrollRevealProps {
  children: ReactNode;
  animation?: AnimationType;
  delay?: number;
  stagger?: number;
  className?: string;
  as?: React.ElementType;
}

export default function ScrollReveal({
  children,
  animation = "fadeUp",
  delay = 0,
  stagger = 0,
  className = "",
  as = "div",
}: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const Tag = as;

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`${styles.wrapper} ${styles[animation]} ${isVisible ? styles.visible : ""} ${className}`}
      style={
        {
          "--delay": `${delay}ms`,
          "--stagger": `${stagger}ms`,
        } as React.CSSProperties
      }
    >
      {children}
    </Tag>
  );
}
