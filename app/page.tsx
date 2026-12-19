import Image from "next/image";
import AcademyGallerySection from "./academy-gallery-section";
import HighlightReveal from "./highlight-reveal";
import IconEntrance from "./icon-entrance";
import JourneySections from "./journey-sections";
import LearningSection from "./learning-section";
import NeonSign from "./neon-sign";
import PhilosophySection from "./philosophy-section";
import PressRipple from "./press-ripple";
import RealitySection from "./reality-section";
import SyllabusSection from "./syllabus-section";

const benefits = ["Structured learning", "Risk-first mindset", "Practical education"];

export default function Home() {
  return (
    <>
      <div className="top-learning-ticker" aria-label="Risk-first options education, hedging, probability, position sizing, and disciplined trading">
        <div className="top-learning-ticker-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <span className="top-learning-ticker-group" key={copy}>
              <span>RISK-FIRST OPTIONS EDUCATION</span><b>✳</b>
              <span>HEDGING &amp; PROBABILITY</span><b>✳</b>
              <span>DISCIPLINED POSITION SIZING</span><b>✳</b>
              <span>PROCESS OVER PREDICTION</span><b>✳</b>
            </span>
          ))}
        </div>
      </div>
      <main className="landing-shell">
        <div className="ambient ambient-top" aria-hidden="true" />
        <div className="ambient ambient-side" aria-hidden="true" />
        <section className="hero-card" aria-labelledby="hero-title">
        <header className="site-header">
          <a className="brand" href="#top" aria-label="Traders Trusted Academy home">
            <Image className="brand-logo brand-logo-header" src="/traders-trusted-logo.png" alt="Traders Trusted Academy" width={967} height={594} priority />
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#top">Home</a>
            <a href="#curriculum">Curriculum</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="header-cta" href="#syllabus-download"><span className="cta-label">Reserve your seat <span aria-hidden="true">↗</span></span></a>
        </header>

        <div className="hero-content" id="top">
          <div className="hero-copy">
            <div className="admission"><span className="live-dot" /> Admission <NeonSign /> <i /> Limited Seats Left</div>
            <h1 id="hero-title">Learn <em className="content-highlight content-highlight--gold">Options</em><br />With a <em className="content-highlight content-highlight--gold">System</em> —<br />Not <em className="content-highlight content-highlight--gold">Guesswork</em>.</h1>
            <p className="hero-description">
              Understand hedging, probability, position sizing and risk management through a structured approach to options education — designed for working professionals who value discipline over hype.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#syllabus-download"><span className="cta-label">Reserve your seat <span aria-hidden="true">↗</span></span></a>
              <a className="button button-secondary" href="#syllabus-download"><span className="cta-label">View curriculum <span aria-hidden="true">↓</span></span></a>
            </div>
            <div className="benefit-list" aria-label="Course highlights">
              {benefits.map((benefit, index) => (
                <span className="benefit" key={benefit}>
                  <span className="benefit-icon" aria-hidden="true">{index === 0 ? "▤" : index === 1 ? "◈" : "↗"}</span>
                  {benefit}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-visual" id="about">
            <div className="visual-orbit orbit-one" aria-hidden="true" />
            <div className="visual-orbit orbit-two" aria-hidden="true" />
            <div className="portrait-frame">
              <Image
                src="/instructor.png"
                alt="Options instructor speaking at a podium"
                fill
                priority
                sizes="(max-width: 760px) 80vw, 42vw"
                className="instructor-photo"
              />
            </div>
            <div className="visual-tag"><span className="tag-icon">✳</span><span>DISCIPLINE FIRST<small>Trade with a plan</small></span></div>
            <div className="visual-caption"><span className="caption-line" /> OPTIONS EDUCATION <b>·</b> BUILT ON PROCESS</div>
          </div>
        </div>
        <div className="hero-footer">
          <span>OPTIONS EDUCATION FOR WORKING PROFESSIONALS</span>
          <span className="footer-divider" />
          <span>HEDGING <b>·</b> PROBABILITY <b>·</b> RISK MANAGEMENT</span>
        </div>
        </section>
        <div className="page-note" id="contact">
          <p className="sr-only">A more thoughtful way to learn options: risk first, process over prediction, structured learning.</p>
          <div className="page-note-marquee" aria-hidden="true">
            {[0, 1].map((copy) => (
              <div className="page-note-group" key={copy}>
                <span>A more thoughtful way to learn options</span>
                <b>Risk first</b>
                <span>Process over prediction</span>
                <b>Structured learning</b>
              </div>
            ))}
          </div>
        </div>
      </main>
      <RealitySection />
      <PhilosophySection />
      <SyllabusSection />
      <LearningSection />
      <AcademyGallerySection />
      <JourneySections />
      <HighlightReveal />
      <IconEntrance />
      <PressRipple />
      <div className="bottom-pin-spacer" aria-hidden="true" />
      <aside className="bottom-pin" aria-label="Academy curriculum">
        <div className="bottom-pin-inner">
          <span><strong>Risk-first options education</strong><small>Build a structured process before taking decisions.</small></span>
          <a href="#syllabus-download"><span className="cta-label">View curriculum <span aria-hidden="true">↗</span></span></a>
        </div>
      </aside>
    </>
  );
}
