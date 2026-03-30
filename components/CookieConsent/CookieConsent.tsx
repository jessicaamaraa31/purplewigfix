"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./CookieConsent.module.css";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("purplewigfix-cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("purplewigfix-cookie-consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("purplewigfix-cookie-consent", "declined");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className={styles.overlay} role="dialog" aria-label="Cookie consent">
      <div className={styles.banner}>
        <p className={styles.text}>
          We use cookies to enhance your browsing experience and analyze site traffic.
          By continuing to use our site, you consent to our use of cookies.{" "}
          <Link href="/contact" className={styles.link}>
            Learn more
          </Link>
        </p>
        <div className={styles.buttons}>
          <button
            type="button"
            onClick={handleDecline}
            className={styles.decline}
            aria-label="Decline cookies"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className={styles.accept}
            aria-label="Accept cookies"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
