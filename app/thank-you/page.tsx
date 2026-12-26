import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./thank-you.css";

export const metadata: Metadata = {
  title: "Thank You | Traders Trusted Academy",
  description:
    "Thank you for submitting your details to Traders Trusted Academy. Your 1:1 Option Selling & Hedging orientation request has been received.",
};

const nextSteps = [
  {
    step: "01",
    title: "Details Received",
    description:
      "Our admissions team has received your submission and noted your current trading experience.",
  },
  {
    step: "02",
    title: "1:1 Call & WhatsApp Confirmation",
    description:
      "You will receive a confirmation message on WhatsApp with your 1:1 Rule-Based Option Hedging session details.",
  },
  {
    step: "03",
    title: "Pick Your Preferred Time Slot",
    description:
      "Want to lock in your slot right away? Choose a convenient date and time directly on our booking calendar.",
  },
];

export default function ThankYouPage() {
  return (
    <main className="ty-page">
      <div className="ty-container">
        <header className="ty-header">
          <Link className="ty-brand" href="/" aria-label="Traders Trusted Academy Home">
            <Image
              src="/traders-trusted-logo.png"
              alt="Traders Trusted Academy"
              width={967}
              height={594}
              className="ty-logo"
              priority
            />
          </Link>

          <div className="ty-check-wrap" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>

          <span className="ty-eyebrow">Submission Confirmed</span>
          <h1 className="ty-title">Thank You! Your Request Has Been Received.</h1>
          <p className="ty-subtitle">
            We appreciate your interest in the Professional Option Selling &amp; Hedging Program at Traders Trusted Academy.
          </p>
        </header>

        <section className="ty-steps-card" aria-label="What happens next">
          <h2>What Happens Next</h2>
          <div className="ty-steps-grid">
            {nextSteps.map((item) => (
              <article className="ty-step-item" key={item.step}>
                <span className="ty-step-num">STEP {item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="ty-actions">
            <Link className="ty-btn ty-btn--primary" href="/book-now">
              <span>Book Your 1:1 Session Slot Now</span>
              <span className="ty-btn-arrow" aria-hidden="true">↗</span>
            </Link>
            <a
              className="ty-btn ty-btn--secondary"
              href="https://wa.me/919559421062?text=Hi%2C%20I%20just%20submitted%20the%20Option%20Selling%20Program%20form."
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Message Us on WhatsApp</span>
              <span className="ty-btn-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <footer className="ty-footer">
          <Link href="/option">← Back to Option Selling Program</Link>
          <span>·</span>
          <Link href="/">Main Academy Page</Link>
        </footer>
      </div>
    </main>
  );
}
