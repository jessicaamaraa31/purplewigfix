"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider/LanguageProvider";
import styles from "./Navbar.module.css";

const navLinks = [
  { href: "/", labelKey: "home" },
  { href: "/about", labelKey: "about" },
  { href: "/services", labelKey: "services" },
  { href: "/contact", labelKey: "contact" },
] as const;

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header
      className={`${styles.header} ${isScrolled ? styles.scrolled : ""} ${isMenuOpen ? styles.menuOpen : ""}`}
    >
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          PURPLEWIGFIX
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`${styles.navLink} ${isActive ? styles.active : ""}`}
                  >
                    {t("nav", link.labelKey)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          <div className={styles.langToggle} role="group" aria-label="Language selection">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`${styles.langBtn} ${language === "en" ? styles.langActive : ""}`}
              aria-pressed={language === "en"}
              aria-label="English"
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("fr")}
              className={`${styles.langBtn} ${language === "fr" ? styles.langActive : ""}`}
              aria-pressed={language === "fr"}
              aria-label="Francais"
            >
              FR
            </button>
          </div>
          <Link href="/contact#booking" className={styles.cta}>
            {t("nav", "book")}
          </Link>
        </div>

        <button
          type="button"
          className={styles.hamburger}
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : ""}`}
        aria-hidden={!isMenuOpen}
      >
        <ul className={styles.mobileNavList}>
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`${styles.mobileNavLink} ${isActive ? styles.active : ""}`}
                >
                  {t("nav", link.labelKey)}
                </Link>
              </li>
            );
          })}
          <li>
            <Link href="/contact#booking" className={styles.mobileCta}>
              {t("nav", "book")}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
