"use client";

import { useEffect, useState, type FormEvent } from "react";
import { getFoilPointerProps } from "./foil-pointer";

const modules = [
  {
    id: "technical-01",
    part: "technical",
    number: "01",
    color: "#ffd166",
    title: "Secrets of Candlesticks",
    summary: "Read candlestick structure",
    icon: "candles",
    description: "Technical Analysis",
  },
  {
    id: "technical-02",
    part: "technical",
    number: "02",
    color: "#ffb18a",
    title: "Elliott Wave",
    summary: "Study Elliott Wave patterns",
    icon: "wave",
    description: "Technical Analysis",
  },
  {
    id: "technical-03",
    part: "technical",
    number: "03",
    color: "#8bdcff",
    title: "Liquidity Concept",
    summary: "Understand market liquidity",
    icon: "liquidity",
    description: "Technical Analysis",
  },
  {
    id: "options-01",
    part: "options",
    number: "01",
    color: "#8bdcff",
    title: "Credit Spreads",
    summary: "Build defined-risk credit spreads",
    icon: "spread",
    description:
      "Mastering Bull Put and Bear Call spreads to collect premium with capped risk and defined stop levels.",
  },
  {
    id: "options-02",
    part: "options",
    number: "02",
    color: "#62e6bf",
    title: "Hedging Techniques",
    summary: "Hedge volatility and portfolio risk",
    icon: "hedge",
    description:
      "Protecting portfolio delta against sudden market shocks, overnight gaps, and high-volatility events.",
  },
  {
    id: "options-03",
    part: "options",
    number: "03",
    color: "#d3b4ff",
    title: "Iron Condors",
    summary: "Trade non-directional ranges",
    icon: "condor",
    description:
      "Structuring non-directional rangebound strategies with double wing protection in stable index environments.",
  },
  {
    id: "options-04",
    part: "options",
    number: "04",
    color: "#ffb18a",
    title: "Strike Selection",
    summary: "Select strikes with probability",
    icon: "strike",
    description:
      "Utilizing Delta, Open Interest, and Expected Move calculations to choose statistically optimal strikes.",
  },
  {
    id: "options-05",
    part: "options",
    number: "05",
    color: "#87bbff",
    title: "Theta & Time Decay",
    summary: "Use theta and time decay",
    icon: "theta",
    description:
      "Understanding time decay acceleration curve and how to turn time passage into a consistent structural edge.",
  },
  {
    id: "options-06",
    part: "options",
    number: "06",
    color: "#ff9f9f",
    title: "Trade Adjustments",
    summary: "Adjust positions by clear rules",
    icon: "adjust",
    description:
      "Rolling options, adjusting spreads, and defending positions when tested before panic exits occur.",
  },
  {
    id: "options-07",
    part: "options",
    number: "07",
    color: "#8fe0b7",
    title: "Position Sizing",
    summary: "Size trades to protect capital",
    icon: "sizing",
    description:
      "Calculated margin management and allocating capital per setup to ensure survival through adverse market cycles.",
  },
  {
    id: "options-08",
    part: "options",
    number: "08",
    color: "#c3d1e2",
    title: "Capital Protection",
    summary: "Set drawdown and loss limits",
    icon: "protect",
    description:
      "Designing drawdown rules, max weekly loss thresholds, and structural risk limits to defend primary equity.",
  },
];

function ModuleIcon({ name }: { name: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...common}>
      {name === "spread" && <><path d="M5 24h22M7 20l5-6 4 3 9-10" /><path d="M20 7h5v5" /></>}
      {name === "hedge" && <><path d="M16 4 27 9v7c0 6-4.5 10-11 13C9.5 26 5 22 5 16V9l11-5Z" /><path d="M10 17h12M18 13l4 4-4 4" /></>}
      {name === "condor" && <><path d="M5 23h22M7 19l5-6 4 4 5-8 4 6" /><path d="M8 8v4M24 8v4" /></>}
      {name === "strike" && <><path d="M6 25V7M6 25h21M10 20l5-5 4 2 7-9" /><circle cx="26" cy="8" r="2" /></>}
      {name === "theta" && <><circle cx="16" cy="16" r="11" /><path d="M16 9v7l5 3M12 4h8" /></>}
      {name === "adjust" && <><path d="M6 10h20M6 22h20" /><circle cx="13" cy="10" r="3" fill="currentColor" /><circle cx="20" cy="22" r="3" fill="currentColor" /></>}
      {name === "sizing" && <><path d="M6 25h20M8 21l5-7 4 3 7-10" /><path d="M20 7h4v4" /></>}
      {name === "protect" && <><path d="M16 4 27 9v7c0 6-4.5 10-11 13C9.5 26 5 22 5 16V9l11-5Z" /><path d="m11 16 3.2 3.2L21 12" /></>}
      {name === "candles" && <><path d="M8 5v22M16 3v26M24 7v20" /><path d="M5 10h6v9H5zM13 12h6v10h-6zM21 13h6v7h-6z" /></>}
      {name === "wave" && <><path d="m4 24 6-13 5 8 5-13 8 18" /><path d="M4 27h24" /></>}
      {name === "liquidity" && <><path d="M5 25h22M7 20l5-8 4 4 8-10" /><path d="M21 6h4v4M8 7h5M10.5 4.5v5" /></>}
    </svg>
  );
}

export default function SyllabusSection() {
  const [leadFormOpen, setLeadFormOpen] = useState(false);

  useEffect(() => {
    if (!leadFormOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLeadFormOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [leadFormOpen]);

  const requestSyllabus = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const experience = String(formData.get("experience") ?? "").trim();

    fetch("/api/ghl-lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, experience, formType: "syllabus" }),
    }).catch((err) => console.warn("GHL lead sync failed:", err));

    const message = `Hi, I would like the detailed options syllabus and a callback.\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nTrading experience: ${experience}`;
    window.open(`https://wa.me/919559421062?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");

    const download = document.createElement("a");
    download.href = "/traders-trusted-academy-curriculum-english.pdf";
    download.download = "traders-trusted-academy-curriculum-english.pdf";
    download.click();
    setLeadFormOpen(false);
  };

  return (
    <section className="syllabus-section" id="curriculum" aria-labelledby="syllabus-title">
      <div className="syllabus-inner">
        <header className="syllabus-heading">
          <span className="syllabus-eyebrow"><span /> THE SYLLABUS</span>
          <h2 id="syllabus-title">Inside the <span className="content-highlight content-highlight--gold content-highlight--gradient">Professional</span><br className="syllabus-break" /> Option Selling Program</h2>
          <p>A structured curriculum covering Technical Analysis and Options Trading through 11 focused modules.</p>
          <div className="syllabus-cover-meta"><span>PROGRAM YEAR · 2026</span><span>BY TRADERS TRUSTED ACADEMY</span></div>
          <span className="syllabus-author-badge" aria-hidden="true"><b>TTA</b><span>TRADERS TRUSTED ACADEMY</span></span>
        </header>

        <div className="syllabus-body">
          <div className="syllabus-parts">
            <section className="syllabus-part" aria-labelledby="technical-analysis-title">
              <header className="syllabus-part-heading">
                <span>PART 1</span>
                <h3 id="technical-analysis-title">Technical Analysis</h3>
              </header>
              <div className="syllabus-cards">
                {modules.filter((module) => module.part === "technical").map((module) => (
                  <article className="syllabus-card" id={`syllabus-module-${module.id}`} key={module.id} style={{ borderTopColor: module.color }}>
                    <div className="module-card-top">
                      <span className="module-number">MODULE {module.number}</span>
                      <span className="module-icon" style={{ color: module.color }}><ModuleIcon name={module.icon} /></span>
                    </div>
                    <h3 style={{ color: module.color }}>{module.title}</h3>
                    <p>{module.description}</p>
                  </article>
                ))}
              </div>
            </section>
            <section className="syllabus-part" aria-labelledby="options-trading-title">
              <header className="syllabus-part-heading">
                <span>PART 2</span>
                <h3 id="options-trading-title">Options Trading</h3>
              </header>
              <div className="syllabus-cards">
                {modules.filter((module) => module.part === "options").map((module) => (
                  <article className="syllabus-card" id={`syllabus-module-${module.id}`} key={module.id} style={{ borderTopColor: module.color }}>
                    <div className="module-card-top">
                      <span className="module-number">MODULE {module.number}</span>
                      <span className="module-icon" style={{ color: module.color }}><ModuleIcon name={module.icon} /></span>
                    </div>
                    <h3 style={{ color: module.color }}>{module.title}</h3>
                    <p>{module.description}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className="syllabus-download foil-card" id="syllabus-download" {...getFoilPointerProps()}>
          <span className="rainbow-border-glow" aria-hidden="true" />
          <span className="rainbow-border-spin" aria-hidden="true" />
          <span className="foil-sheet" aria-hidden="true" />
          <span className="foil-glare" aria-hidden="true" />
          <div className="download-copy"><span className="download-mark" aria-hidden="true">↓</span><span><strong>Explore the complete curriculum</strong><small>Keep the 11-module program outline for reference.</small></span></div>
          <button className="download-button" type="button" onClick={() => setLeadFormOpen(true)}><span className="cta-label">Download detailed syllabus PDF <span aria-hidden="true">&#8599;</span></span></button>
        </div>
      </div>

      {leadFormOpen && (
        <div className="lead-modal-backdrop" onClick={() => setLeadFormOpen(false)}>
          <section className="lead-modal" role="dialog" aria-modal="true" aria-labelledby="lead-modal-title" onClick={(event) => event.stopPropagation()}>
            <button className="lead-modal-close" type="button" aria-label="Close form" onClick={() => setLeadFormOpen(false)}>&times;</button>
            <div className="lead-modal-form-panel">
              <span className="lead-modal-mark" aria-hidden="true">+</span>
              <h2 id="lead-modal-title">Tell us about your learning goals</h2>
              <p className="lead-modal-intro">Share a few details and our academy team will help you find the right next step.</p>
              <form className="lead-form" onSubmit={requestSyllabus}>
                <label className="lead-field"><span className="lead-field-label">Full Name <span className="required-mark" aria-hidden="true">*</span></span><span className="lead-control"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.5-3.5 3-5.5 7-5.5s6.5 2 7 5.5" /></svg><input name="name" type="text" placeholder="e.g. Ramesh Kumar" autoComplete="name" autoFocus required /></span></label>
                <label className="lead-field"><span className="lead-field-label">Email Address <span className="required-mark" aria-hidden="true">*</span></span><span className="lead-control"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg><input name="email" type="email" placeholder="e.g. ramesh@example.com" autoComplete="email" required /></span></label>
                <label className="lead-field"><span className="lead-field-label">Phone / WhatsApp <span className="required-mark" aria-hidden="true">*</span></span><span className="lead-control"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5 10 3l2 4.5-2 1.7a15 15 0 0 0 4.8 4.8l1.7-2L21 14l-.5 3c-.2 1.1-1.2 2-2.4 2A15.5 15.5 0 0 1 5 5.9c0-1.2.9-2.2 2-2.4Z" /></svg><input name="phone" type="tel" placeholder="98765 43210" autoComplete="tel" inputMode="tel" pattern="[0-9+() -]{10,}" required /></span></label>
                <label className="lead-field lead-experience-field"><span className="lead-field-label">Trading Experience</span>
                  <select name="experience" defaultValue="Beginner (0–1 years)">
                    <option>Beginner (0–1 years)</option>
                    <option>Intermediate (1–3 years)</option>
                    <option>Experienced (3+ years)</option>
                  </select>
                </label>
                <button className="lead-submit" type="submit"><span className="cta-label">Request syllabus <span aria-hidden="true">↗</span></span></button>
                <p className="lead-form-note">Your details open in WhatsApp for you to review and send. No high-pressure calls.</p>
              </form>
            </div>
            <aside className="lead-modal-info">
              <span className="lead-info-kicker"><i aria-hidden="true" /> Admissions are open</span>
              <h3>Build your trading process with confidence.</h3>
              <p>Get a practical overview of our risk-first options curriculum and speak with the academy team.</p>
              <div className="lead-info-stats">
                <span><strong>11</strong><small>Learning modules</small></span>
                <span><strong>100%</strong><small>Education focused</small></span>
                <span><strong>Risk</strong><small>First approach</small></span>
              </div>
              <div className="lead-info-foot"><span>TRADERS TRUSTED ACADEMY</span><span>STRUCTURE · DISCIPLINE · PRACTICE</span></div>
            </aside>
          </section>
        </div>
      )}
    </section>
  );
}
