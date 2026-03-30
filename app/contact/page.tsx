import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm/ContactForm";
import LocationHours from "@/components/LocationHours/LocationHours";
import BookingScheduler from "@/components/BookingScheduler/BookingScheduler";
import SupportInfo from "@/components/SupportInfo/SupportInfo";
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop";
import styles from "../page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with PURPLEWIGFIX. Book an appointment online, find our location, or reach us by phone or email.",
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <ContactForm />
      <LocationHours />
      <BookingScheduler />
      <SupportInfo />
      <ScrollToTop />
    </div>
  );
}
