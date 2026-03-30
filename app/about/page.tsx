import type { Metadata } from "next";
import MissionVision from "@/components/MissionVision/MissionVision";
import TeamShowcase from "@/components/TeamShowcase/TeamShowcase";
import SalonTimeline from "@/components/SalonTimeline/SalonTimeline";
import StatsSection from "@/components/StatsSection/StatsSection";
import VideoEmbed from "@/components/VideoEmbed/VideoEmbed";
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop";
import styles from "../page.module.css";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about PURPLEWIGFIX - our mission, our team, and our commitment to comprehensive beauty and wellness.",
};

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <MissionVision />
      <TeamShowcase />
      <SalonTimeline />
      <VideoEmbed />
      <StatsSection />
      <ScrollToTop />
    </div>
  );
}
