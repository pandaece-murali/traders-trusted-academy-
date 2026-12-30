import type { Metadata } from "next";
import Script from "next/script";
import BookVideo from "./book-video";
import "./book-now.css";

export const metadata: Metadata = {
  title: "Book Now | Traders Trusted Academy",
  description:
    "Schedule your 1:1 Rule-Based Option Hedging System orientation session with Traders Trusted Academy.",
};

export default function BookNowPage() {
  return (
    <main className="book-page">
      <div className="book-container">
        <header className="book-header">
          <BookVideo />

          <span className="book-eyebrow">1:1 Orientation Booking</span>
          <h1 className="book-title">Book Your 1:1 Rule-Based Option Hedging Session</h1>
          <p className="book-subtitle">
            Select a convenient date and time below to reserve your slot. Once scheduled, you will be automatically redirected to complete your ₹299/- payment.
          </p>
        </header>

        <section className="book-widget-card" aria-label="Booking calendar">
          <iframe
            src="https://link.pandaece.com/widget/booking/Fqu2khAuRFqNHe2CFuB2"
            allow="payment"
            style={{ width: "100%", border: "none", overflow: "hidden", minHeight: "760px" }}
            scrolling="no"
            id="Fqu2khAuRFqNHe2CFuB2_1798121379819"
            title="Book 1:1 Rule-Based Option Hedging System"
          />
        </section>
      </div>

      <Script src="https://link.pandaece.com/js/form_embed.js" strategy="afterInteractive" />
    </main>
  );
}
