"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";

const PAYMENT_PAGE_URL = "/book-now";

export default function OrientationClient() {
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const experience = String(formData.get("experience") ?? "");
    const capital = String(formData.get("capital") ?? "");
    const losses = String(formData.get("losses") ?? "");
    const capitalConfirmed = formData.get("capitalConfirmed") === "on";

    if (!capitalConfirmed || capital === "below-150k") {
      setSubmitError("This program is currently available to applicants with at least ₹1.5 lakh in available capital.");
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/ghl-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, experience, capital, losses, capitalConfirmed }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setSubmitError(data.error ?? "Could not submit your details. Please try again.");
        setSubmitting(false);
        return;
      }

      setSubmitted(true);
      window.setTimeout(() => {
        window.location.assign(PAYMENT_PAGE_URL);
      }, 250);
    } catch {
      setSubmitError("Network error while submitting form. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <main className="ori-page">
      <div className="ori-container">
        <header className="ori-hero" aria-labelledby="ori-title">
          <Link className="ori-brand" href="/" aria-label="Traders Trusted Academy Home">
            <Image
              src="/traders-trusted-logo.png"
              alt="Traders Trusted Academy"
              width={967}
              height={594}
              className="ori-logo"
              priority
            />
          </Link>

          <span className="ori-eyebrow">1:1 Rule-Based Option Hedging</span>
          <h1 id="ori-title" className="ori-title">
            Watch How Our Rule-Based Tested Option Hedging System Works
          </h1>
          <p className="ori-subtitle">
            Watch the overview and fill out the form to book your 1:1 appointment for just ₹299/-.
          </p>
        </header>

        {/* Top Split: Video (Left) + Form (Right) */}
        <section className="ori-split" aria-label="Video and Appointment Registration">
          <div className="ori-video-wrap">
            <div className="ori-video-frame">
              {videoPlaying ? (
                <iframe
                  className="ori-video-iframe"
                  src="https://www.youtube.com/embed/v_OQFCM7O88?autoplay=1&rel=0"
                  title="Traders Trusted Academy — Option Hedging System Overview"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  className="ori-video-poster"
                  onClick={() => setVideoPlaying(true)}
                  aria-label="Play orientation overview video"
                >
                  <Image
                    src="/instructor.png"
                    alt="Bharat Sharma teaching options hedging and risk management"
                    fill
                    priority
                    sizes="(max-width: 900px) 94vw, 560px"
                    className="ori-video-img"
                  />
                  <div className="ori-video-overlay">
                    <span className="ori-play-btn" aria-hidden="true">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                    <span className="ori-video-label">Watch: Rule-Based Option Hedging Walkthrough</span>
                  </div>
                </button>
              )}
            </div>
          </div>

          <div className="ori-form-card" id="ori-form">
            <div className="ori-form-head">
              <h2>Book Your 1:1 Appointment</h2>
              <p>Enter your details to proceed to the appointment calendar (₹299/-).</p>
            </div>

            {submitError && (
              <div className="ori-alert ori-alert--error" role="alert">
                {submitError}
              </div>
            )}

            {submitted && (
              <div className="ori-alert ori-alert--success">
                ✓ Details saved! Redirecting you to the{" "}
                <Link href={PAYMENT_PAGE_URL}>appointment page</Link>.
              </div>
            )}

            <form className="ori-form" onSubmit={handleSubmit}>
              <label className="ori-field">
                <span>Full Name *</span>
                <input
                  name="name"
                  type="text"
                  placeholder="e.g. Ramesh Kumar"
                  autoComplete="name"
                  required
                />
              </label>

              <label className="ori-field">
                <span>Email Address *</span>
                <input
                  name="email"
                  type="email"
                  placeholder="e.g. ramesh@example.com"
                  autoComplete="email"
                  required
                />
              </label>

              <label className="ori-field">
                <span>Phone / WhatsApp *</span>
                <input
                  name="phone"
                  type="tel"
                  placeholder="10-digit WhatsApp number"
                  autoComplete="tel"
                  inputMode="tel"
                  pattern="[0-9+() -]{10,}"
                  required
                />
              </label>

              <label className="ori-field">
                <span>Trading Experience Level *</span>
                <select name="experience" defaultValue="" required>
                  <option value="" disabled>Select your experience</option>
                  <option>Beginner (0-1 years)</option>
                  <option>Intermediate (1-3 years)</option>
                  <option>Experienced Options Trader (3+ years)</option>
                </select>
              </label>

              <label className="ori-field">
                <span>Available Capital to Start *</span>
                <select name="capital" defaultValue="" required>
                  <option value="" disabled>Select available capital</option>
                  <option value="below-150k">Below ₹1.5 lakh</option>
                  <option value="150k-3lakh">₹1.5 lakh – ₹3 lakh</option>
                  <option value="3-5lakh">₹3 lakh – ₹5 lakh</option>
                  <option value="above-5lakh">Above ₹5 lakh</option>
                </select>
              </label>

              <label className="ori-field">
                <span>Trading Losses So Far *</span>
                <select name="losses" defaultValue="" required>
                  <option value="" disabled>Select an option</option>
                  <option>No losses so far</option>
                  <option>Below ₹50,000</option>
                  <option>₹50,000 – ₹1.5 lakh</option>
                  <option>₹1.5 lakh – ₹5 lakh</option>
                  <option>Above ₹5 lakh</option>
                  <option>Prefer not to say</option>
                </select>
              </label>

              <label className="ori-eligibility-check">
                <input type="checkbox" name="capitalConfirmed" required />
                <span>I confirm that I have at least ₹1.5 lakh in available capital to start. *</span>
              </label>

              <button type="submit" className="ori-cta-btn ori-cta-btn--full" disabled={submitting}>
                <span>
                  {submitting
                    ? "Opening Appointment..."
                    : "Book 1:1 Call For Rule-Based Tested Option Hedging System In Just ₹299/-"}
                </span>
                <span className="ori-cta-arrow" aria-hidden="true">↗</span>
              </button>

              <p className="ori-form-note">
                You will be redirected to the appointment booking page next · Limited 5 seats per batch
              </p>
            </form>
          </div>
        </section>

        <footer className="ori-footer">
          <Link href="/Best_Option_Trading_Course">← Option Selling Program</Link>
          <span>·</span>
          <Link href="/">Main Academy Page</Link>
        </footer>
      </div>
    </main>
  );
}
