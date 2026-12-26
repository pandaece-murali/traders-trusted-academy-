import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import "./book-now.css";

const PAYMENT_PAGE_URL =
  "https://walee.courses.store/937574?utm_source%3Dother%26utm_medium%3Dtutor-course-referral%26utm_campaign%3Dcourse-overview-webapp";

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

        <section className="book-payment-card" aria-label="Payment page">
          <div className="book-payment-copy">
            <span className="book-payment-eyebrow">Final Step · ₹299/-</span>
            <h2>Complete Your 1:1 Orientation Payment</h2>
            <p>
              After picking your slot above, proceed to the official payment page to confirm your seat.
            </p>
          </div>
          <a
            className="book-btn book-btn--primary"
            href={PAYMENT_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Proceed to Payment Page — Just ₹299/-</span>
            <span className="book-btn-arrow" aria-hidden="true">↗</span>
          </a>
        </section>
      </div>

      <Script src="https://link.pandaece.com/js/form_embed.js" strategy="afterInteractive" />
    </main>
  );
}
