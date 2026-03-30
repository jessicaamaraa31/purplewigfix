import type { Metadata } from "next";
import ServiceCatalog from "@/components/ServiceCatalog/ServiceCatalog";
import PromoSection from "@/components/PromoSection/PromoSection";
import FAQAccordion from "@/components/FAQAccordion/FAQAccordion";
import BeforeAfterSlider from "@/components/BeforeAfterSlider/BeforeAfterSlider";
import ImageGallery from "@/components/ImageGallery/ImageGallery";
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop";
import styles from "../page.module.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our full range of beauty services: hair, nails, skin, spa and wellness. View pricing and book your appointment.",
};

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <ServiceCatalog />
      <PromoSection />
      <FAQAccordion />
      <BeforeAfterSlider />
      <ImageGallery />
      <ScrollToTop />
    </div>
  );
}
