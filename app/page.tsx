import Hero from "@/components/Hero/Hero";
import ServicesShowcase from "@/components/ServicesShowcase/ServicesShowcase";
import AboutSummary from "@/components/AboutSummary/AboutSummary";
import TestimonialsCarousel from "@/components/TestimonialsCarousel/TestimonialsCarousel";
import CTABanner from "@/components/CTABanner/CTABanner";
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop";
import styles from "./page.module.css";

export const metadata = {
  title: "Home",
  description:
    "PURPLEWIGFIX - A sleek, modern beauty salon offering hair, skin, nails, lashes and wellness services. Book your experience online.",
};

export default function HomePage() {
  return (
    <div className={styles.page}>
      <Hero />
      <ServicesShowcase />
      <AboutSummary />
      <TestimonialsCarousel />
      <CTABanner />
      <ScrollToTop />
    </div>
  );
}
