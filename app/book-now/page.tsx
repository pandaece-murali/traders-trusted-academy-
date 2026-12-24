import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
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
          <Link className="book-brand" href="/" aria-label="Traders Trusted Academy Home">
            <Image
              src="/traders-trusted-logo.png"
              alt="Traders Trusted Academy"
              width={967}
              height={594}
              className="book-logo"
              priority
            />
          </Link>

          <span className="book-eyebrow">1:1 Orientation Booking</span>
          <h1 className="book-title">Book Your 1:1 Rule-Based Option Hedging Session</h1>
          <p className="book-subtitle">
            Select a convenient date and time below to reserve your slot with Traders Trusted Academy.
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

        <footer className="book-footer">
          <Link className="book-btn book-btn--primary" href="/Option">
            <span className="book-btn-arrow" aria-hidden="true">←</span>
            <span>Back to Option Selling Program</span>
          </Link>
          <Link className="book-btn book-btn--secondary" href="/">
            <span>Main Academy Page</span>
            <span className="book-btn-arrow" aria-hidden="true">↗</span>
          </Link>
        </footer>
      </div>

      <Script src="https://link.pandaece.com/js/form_embed.js" strategy="afterInteractive" />
    </main>
  );
}
