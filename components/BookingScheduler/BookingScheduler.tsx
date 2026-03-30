"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./BookingScheduler.module.css";

const TIME_SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
];

const DAYS_AHEAD = 7;

function formatDate(d: Date) {
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export default function BookingScheduler() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [dates, setDates] = useState<Date[]>([]);

  useEffect(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const arr: Date[] = [];
    for (let i = 0; i < DAYS_AHEAD; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() + i);
      arr.push(d);
    }
    setDates(arr);
  }, []);

  return (
    <section
      id="booking"
      className={styles.section}
      aria-labelledby="booking-heading"
    >
      <div className="container">
        <ScrollReveal animation="fadeUp">
          <h2 id="booking-heading" className={styles.heading}>
            Book Your Appointment
          </h2>
          <p className={styles.subheading}>
            Select a date and time below, then complete your booking on the next step.
          </p>
        </ScrollReveal>
        <ScrollReveal animation="fadeUp">
          <div className={styles.scheduler}>
            <div className={styles.calendar}>
              <h3>Select Date</h3>
              <div className={styles.dates}>
                {dates.map((d) => (
                  <button
                    key={d.toISOString()}
                    type="button"
                    className={`${styles.dateBtn} ${selectedDate?.toDateString() === d.toDateString() ? styles.active : ""}`}
                    onClick={() => setSelectedDate(d)}
                  >
                    {formatDate(d)}
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.times}>
              <h3>Select Time</h3>
              <div className={styles.slots}>
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`${styles.slotBtn} ${selectedTime === slot ? styles.active : ""}`}
                    onClick={() => setSelectedTime(slot)}
                    disabled={!selectedDate}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className={styles.ctaWrap}>
            <Link
              href={
                selectedDate && selectedTime
                  ? `mailto:abenapurple66@gmail.com?subject=Booking Request - ${selectedDate.toLocaleDateString()} at ${selectedTime}`
                  : "#"
              }
              className={`${styles.cta} ${selectedDate && selectedTime ? "" : styles.disabled}`}
              aria-disabled={!selectedDate || !selectedTime}
            >
              Confirm Booking
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
