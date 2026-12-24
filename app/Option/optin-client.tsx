"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import FAQItem from "../faq-item";
import { getFoilPointerProps } from "../foil-pointer";
import HighlightReveal from "../highlight-reveal";
import IconEntrance from "../icon-entrance";
import PressRipple from "../press-ripple";
import ShimmerImage from "../shimmer-image";

const COURSE_REDIRECT_URL =
  "https://walee.courses.store/937574?utm_source%3Dother%26utm_medium%3Dtutor-course-referral%26utm_campaign%3Dcourse-overview-webapp";

const forYouItems = [
  "Working professionals who want a time-efficient options framework (30 mins/day) without 6 hours of chart watching.",
  "Learners who want a step-by-step, defined-risk roadmap instead of fragmented social media videos.",
  "Traders tired of blindly following Telegram tips who want to build independent decision-making capability.",
  "Disciplined individuals who prioritize capital preservation, position sizing, and mathematical probability over hype.",
];

const notForYouItems = [
  "Anyone looking for get-rich-quick schemes, overnight wealth, or guaranteed monthly returns.",
  "Traders who want daily buy/sell advisory signals or managed account services instead of learning the process.",
  "People unwilling to follow strict stop-loss, position sizing, and capital protection rules.",
  "Gamblers who prefer unhedged, unlimited-risk option selling without a written adjustment plan.",
];

const roadblocks = [
  {
    num: "01",
    title: "\"I don't know where to start.\"",
    description: "Too much conflicting information, endless social media strategies, and unstructured video channels create noise and confusion.",
    solution: "Step-by-step roadmap",
    svg: "roadmap",
  },
  {
    num: "02",
    title: "\"One bad decision ruins my confidence.\"",
    description: "Without a clearly defined risk framework, emotional reactions take over, leading to panic exits or holding losing positions too long.",
    solution: "Defined risk rules",
    svg: "shield",
  },
  {
    num: "03",
    title: "\"I don't have all day to watch charts.\"",
    description: "Working professionals need structured options learning that respects full-time careers rather than requiring full-day screen fatigue.",
    solution: "Time-efficient framework",
    svg: "clock",
  },
  {
    num: "04",
    title: "\"I want to understand — not follow tips.\"",
    description: "Blindly following Telegram tips or alert services builds dependency. True confidence comes from understanding the logic yourself.",
    solution: "Independent capability",
    svg: "logic",
  },
  {
    num: "05",
    title: "\"Sudden market gaps wipe out weeks of gains.\"",
    description: "Unhedged directional positions leave your capital exposed to overnight shocks and high-volatility spikes.",
    solution: "Portfolio hedging & sizing",
    svg: "hedge",
  },
];

const technicalModules = [
  {
    number: "01",
    title: "Secrets of Candlesticks",
    description: "Technical Analysis",
    color: "#ffd166",
    icon: "candles",
    premium: false,
  },
  {
    number: "02",
    title: "Elliott Wave",
    description: "Technical Analysis",
    color: "#ffb18a",
    icon: "wave",
    premium: false,
  },
  {
    number: "03",
    title: "Liquidity Concept",
    description: "Technical Analysis",
    color: "#8bdcff",
    icon: "liquidity",
    premium: false,
  },
  {
    number: "04",
    title: "Institutional Entry Modules",
    description: "Precision institutional order blocks, smart-money accumulation zones, and high-probability entry triggers.",
    color: "#ffd166",
    icon: "institutional",
    premium: true,
  },
  {
    number: "05",
    title: "Volume Spread Analysis",
    description: "Decoding volume-to-price spread anomalies to spot institutional absorption, climax, and smart-money intent.",
    color: "#72f4d9",
    icon: "vsa",
    premium: true,
  },
  {
    number: "06",
    title: "Order Flow",
    description: "Reading footprint imbalances, delta divergence, and resting liquidity to confirm institutional entries.",
    color: "#ffb18a",
    icon: "orderflow",
    premium: true,
  },
];

const optionsModules = [
  {
    number: "01",
    title: "Credit Spreads",
    description: "Mastering Bull Put and Bear Call spreads to collect premium with capped risk and defined stop levels.",
    color: "#8bdcff",
    icon: "spread",
  },
  {
    number: "02",
    title: "Hedging Techniques",
    description: "Protecting portfolio delta against sudden market shocks, overnight gaps, and high-volatility events.",
    color: "#62e6bf",
    icon: "hedge",
  },
  {
    number: "03",
    title: "Iron Condors",
    description: "Structuring non-directional rangebound strategies with double wing protection in stable index environments.",
    color: "#d3b4ff",
    icon: "condor",
  },
  {
    number: "04",
    title: "Strike Selection",
    description: "Utilizing Delta, Open Interest, and Expected Move calculations to choose statistically optimal strikes.",
    color: "#ffb18a",
    icon: "strike",
  },
  {
    number: "05",
    title: "Theta & Time Decay",
    description: "Understanding time decay acceleration curve and how to turn time passage into a consistent structural edge.",
    color: "#87bbff",
    icon: "theta",
  },
  {
    number: "06",
    title: "Trade Adjustments",
    description: "Rolling options, adjusting spreads, and defending positions when tested before panic exits occur.",
    color: "#ff9f9f",
    icon: "adjust",
  },
  {
    number: "07",
    title: "Position Sizing",
    description: "Calculated margin management and allocating capital per setup to ensure survival through adverse market cycles.",
    color: "#8fe0b7",
    icon: "sizing",
  },
  {
    number: "08",
    title: "Capital Protection",
    description: "Designing drawdown rules, max weekly loss thresholds, and structural risk limits to defend primary equity.",
    color: "#c3d1e2",
    icon: "protect",
  },
];

function CurriculumModuleIcon({ name }: { name: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...common}>
      {name === "candles" && <><path d="M8 5v22M16 3v26M24 7v20" /><path d="M5 10h6v9H5zM13 12h6v10h-6zM21 13h6v7h-6z" /></>}
      {name === "wave" && <><path d="m4 24 6-13 5 8 5-13 8 18" /><path d="M4 27h24" /></>}
      {name === "liquidity" && <><path d="M5 25h22M7 20l5-8 4 4 8-10" /><path d="M21 6h4v4M8 7h5M10.5 4.5v5" /></>}
      {name === "institutional" && <><rect x="5" y="13" width="22" height="13" rx="2" /><path d="M9 13V9a7 7 0 0 1 14 0v4M16 18v4" /><circle cx="16" cy="18" r="1.5" fill="currentColor" /></>}
      {name === "vsa" && <><path d="M5 25h22M7 25V16M13 25V10M19 25V13M25 25V7" /><path d="M7 12l6-4 6 3 6-6" /></>}
      {name === "orderflow" && <><path d="M6 8h9M6 14h14M6 20h11M6 26h17" /><path d="M21 6v14M18 17l3 3 3-3" /></>}
      {name === "spread" && <><path d="M5 24h22M7 20l5-6 4 3 9-10" /><path d="M20 7h5v5" /></>}
      {name === "hedge" && <><path d="M16 4 27 9v7c0 6-4.5 10-11 13C9.5 26 5 22 5 16V9l11-5Z" /><path d="M10 17h12M18 13l4 4-4 4" /></>}
      {name === "condor" && <><path d="M5 23h22M7 19l5-6 4 4 5-8 4 6" /><path d="M8 8v4M24 8v4" /></>}
      {name === "strike" && <><path d="M6 25V7M6 25h21M10 20l5-5 4 2 7-9" /><circle cx="26" cy="8" r="2" /></>}
      {name === "theta" && <><circle cx="16" cy="16" r="11" /><path d="M16 9v7l5 3M12 4h8" /></>}
      {name === "adjust" && <><path d="M6 10h20M6 22h20" /><circle cx="13" cy="10" r="3" fill="currentColor" /><circle cx="20" cy="22" r="3" fill="currentColor" /></>}
      {name === "sizing" && <><path d="M6 25h20M8 21l5-7 4 3 7-10" /><path d="M20 7h4v4" /></>}
      {name === "protect" && <><path d="M16 4 27 9v7c0 6-4.5 10-11 13C9.5 26 5 22 5 16V9l11-5Z" /><path d="m11 16 3.2 3.2L21 12" /></>}
    </svg>
  );
}

const learningVisuals = [
  {
    title: "Live Case Studies & Past Trade Reviews",
    description: "Analyze how real options positions behaved during high volatility and gap days.",
    image: "/learning/case-studies.svg",
    imageAlt: "Illustration of a trader reviewing market charts and data",
  },
  {
    title: "Adjustment Decision Trees",
    description: "Learn exactly when to roll, adjust, or close a position without guesswork.",
    image: "/learning/adjustment-decisions.svg",
    imageAlt: "Illustration of a trader studying strategy outcomes",
  },
  {
    title: "Journaling & Feedback Loops",
    description: "Submit your trade logic for constructive mentor review and refinement.",
    image: "/learning/trade-journal.svg",
    imageAlt: "Illustration of a checked trading journal and checklist",
  },
];

const academyMoments = [
  { title: "Workshop session", src: "https://traderstrustedacademy.org/main1.png" },
  { title: "Trading setup", src: "https://traderstrustedacademy.org/2nd.png" },
  { title: "Market analyst", src: "https://traderstrustedacademy.org/side2.png" },
  { title: "Trading journal", src: "https://traderstrustedacademy.org/down1.png" },
  { title: "Group celebration", src: "https://traderstrustedacademy.org/down2.png" },
  { title: "Certificate", src: "https://traderstrustedacademy.org/down3.png" },
];

const studentVideos = [
  { id: "tubPq3XGTcY", tag: "STUDENT STORY", title: "Age 16: Shubham’s Options Hedging Feedback" },
  { id: "OIwG_3SXdN8", tag: "STUDENT STORY", title: "Neha’s Options Hedging Course Feedback" },
  { id: "eHHu-9W9b-0", tag: "STUDENT STORY", title: "Mahesh’s Options Hedging Feedback" },
  { id: "v_OQFCM7O88", tag: "CLASSROOM", title: "Classroom Session With Students" },
  { id: "FwkMHuhBOnw", tag: "LIVE MARKET", title: "Live Market Practical Session" },
];

const faqItems = [
  {
    question: "Is this program suitable for complete beginners?",
    answer: "Yes. While having basic familiarity with stock markets helps, Module 01 begins with core options mechanics, terminologies, and foundational concepts before advancing to spread building.",
  },
  {
    question: "How much time do I need to dedicate weekly?",
    answer: "The program is designed for working professionals. We recommend 3–4 hours per week for course video modules and 1.5 hours on weekends for live interactive reviews.",
  },
  {
    question: "Is this financial advice or a trade recommendation service?",
    answer: "No. We are strictly an educational institution. We do not provide buy/sell tips, advisory signals, or managed account services. We teach independent decision-making skills.",
  },
  {
    question: "Are market returns guaranteed?",
    answer: "Absolutely not. Market returns can never be guaranteed. Anyone offering guarantees in options trading is engaging in misrepresentation.",
  },
  {
    question: "What learning material is included?",
    answer: "Includes lifetime access to structured video modules, PDF rule sheets, position sizing Excel calculators, risk management templates, and case study archives.",
  },
];

function AnimatedCardSvg({ type, color = "#08d1b1" }: { type: string; color?: string }) {
  const strokeProps = {
    fill: "none",
    stroke: color,
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg className="svg-anim-svg" viewBox="0 0 220 110" aria-hidden="true">
      {(type === "roadmap" || type === "spread") && (
        <>
          <line x1="20" y1="88" x2="200" y2="88" stroke="rgba(138,200,255,0.22)" strokeWidth="1.5" />
          <line x1="20" y1="22" x2="20" y2="88" stroke="rgba(138,200,255,0.22)" strokeWidth="1.5" />
          <rect x="44" y="56" width="12" height="32" rx="3" fill="rgba(8,209,177,0.22)" />
          <rect x="78" y="44" width="12" height="44" rx="3" fill="rgba(40,120,208,0.28)" />
          <rect x="112" y="50" width="12" height="38" rx="3" fill="rgba(8,209,177,0.22)" />
          <rect x="146" y="30" width="12" height="58" rx="3" fill="rgba(255,209,102,0.26)" />
          <path className="svg-draw-line" d="M26 78 L64 56 L100 64 L138 38 L186 22" {...strokeProps} />
          <path d="M174 22h12v12" {...strokeProps} />
          <circle className="svg-pulse-node" cx="186" cy="22" r="5" fill="#ffd166" />
          <circle className="svg-pulse-node" cx="100" cy="64" r="3.5" fill={color} />
        </>
      )}
      {(type === "shield" || type === "hedge" || type === "protect") && (
        <>
          <circle className="svg-spin-slow" cx="110" cy="55" r="42" fill="none" stroke="rgba(138,200,255,0.2)" strokeWidth="1.5" strokeDasharray="6 6" />
          <path
            className="svg-draw-line"
            d="M110 15 L146 29 V54 C146 74 130 88 110 97 C90 88 74 74 74 54 V29 Z"
            {...strokeProps}
            fill="rgba(8,209,177,0.1)"
          />
          <path className="svg-draw-line" d="M94 56 L105 67 L128 43" stroke="#ffd166" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle className="svg-pulse-node" cx="52" cy="36" r="3" fill={color} />
          <circle className="svg-pulse-node" cx="168" cy="72" r="3" fill="#ffd166" />
        </>
      )}
      {(type === "clock" || type === "theta") && (
        <>
          <path d="M32 82 Q96 76 142 46 T194 24" fill="none" stroke="rgba(138,200,255,0.22)" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle className="svg-spin-slow" cx="110" cy="55" r="38" fill="none" stroke="rgba(255,209,102,0.28)" strokeWidth="1.5" strokeDasharray="8 6" />
          <circle className="svg-draw-line" cx="110" cy="55" r="28" {...strokeProps} fill="rgba(40,120,208,0.12)" />
          <path d="M110 38v17l11 7" stroke="#ffd166" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle className="svg-pulse-node" cx="110" cy="55" r="4" fill={color} />
        </>
      )}
      {(type === "logic" || type === "strike") && (
        <>
          <line x1="24" y1="88" x2="196" y2="88" stroke="rgba(138,200,255,0.24)" strokeWidth="1.5" />
          <line x1="110" y1="18" x2="110" y2="88" stroke="rgba(255,209,102,0.35)" strokeWidth="1.5" strokeDasharray="4 4" />
          <path className="svg-draw-line" d="M28 84 Q66 84 86 44 T110 22 T134 44 T192 84" {...strokeProps} fill="rgba(8,209,177,0.08)" />
          <circle className="svg-pulse-node" cx="110" cy="22" r="5" fill="#ffd166" />
          <circle className="svg-pulse-node" cx="76" cy="58" r="3.5" fill={color} />
          <circle className="svg-pulse-node" cx="144" cy="58" r="3.5" fill={color} />
        </>
      )}
      {type === "condor" && (
        <>
          <line x1="20" y1="70" x2="200" y2="70" stroke="rgba(138,200,255,0.25)" strokeWidth="1.5" strokeDasharray="4 4" />
          <path className="svg-draw-line" d="M28 84 L68 32 L152 32 L192 84" {...strokeProps} fill="rgba(211,180,255,0.08)" />
          <circle className="svg-pulse-node" cx="68" cy="32" r="4.5" fill="#ffd166" />
          <circle className="svg-pulse-node" cx="152" cy="32" r="4.5" fill="#ffd166" />
          <rect className="svg-float-el" x="92" y="42" width="36" height="18" rx="4" fill="rgba(8,209,177,0.18)" stroke={color} strokeWidth="1.2" />
        </>
      )}
    </svg>
  );
}

function StudentVideoFacade({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="optin-video-frame"
        src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      className="optin-video-facade"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt={title}
        loading="lazy"
        decoding="async"
        className="optin-video-thumb"
      />
      <span className="optin-video-play" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  );
}

export default function OptinClient() {
  const [mounted, setMounted] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".optin-reveal"));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.01, rootMargin: "250px 0px 250px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));
      rafId = 0;
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToForm = () => {
    const formSection = document.getElementById("optin-form");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    window.setTimeout(() => {
      document.getElementById("optin-name-input")?.focus({ preventScroll: true });
    }, 450);
  };

  const handleLeadSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const experience = String(formData.get("experience") ?? "");

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/ghl-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, experience }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setSubmitError(data.error ?? "Could not submit your request. Please try again.");
        setSubmitting(false);
        return;
      }

      const download = document.createElement("a");
      download.href = "/traders-trusted-academy-curriculum-english.pdf";
      download.download = "traders-trusted-academy-curriculum-english.pdf";
      download.click();

      setSubmitted(true);
      window.setTimeout(() => {
        window.location.assign(COURSE_REDIRECT_URL);
      }, 250);
    } catch {
      setSubmitError("Network error while submitting form. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="optin-page">
      <div className="optin-scroll-progress" aria-hidden="true" />
      <HighlightReveal />
      <IconEntrance />
      <PressRipple />

      {/* 1. Centered Hero + VSL Opt-In */}
      <header className="optin-hero" id="top">
        <div className="optin-orbit optin-orbit--one" aria-hidden="true" />
        <div className="optin-orbit optin-orbit--two" aria-hidden="true" />
        <div className="optin-container">
          <div className="optin-top-bar">
            <Link className="optin-brand-link" href="/" aria-label="Traders Trusted Academy Home">
              <Image
                src="/traders-trusted-logo.png"
                alt="Traders Trusted Academy"
                width={967}
                height={594}
                className="brand-logo brand-logo-header"
                priority
              />
            </Link>
            <div className="optin-pill">
              <span className="optin-pill-dot" aria-hidden="true" />
              <span>Admission Open · Only 5 Students Per Batch</span>
            </div>
          </div>

          <h1 className="optin-hero-title optin-hero-stagger">
            Learn <em className="content-highlight content-highlight--gold">Options</em> With a{" "}
            <em className="content-highlight content-highlight--mint">System</em> — Not Guesswork.
          </h1>
          <p className="optin-hero-subtitle optin-hero-stagger optin-hero-stagger--2">
            Understand hedging, probability, position sizing and risk management through a structured approach to
            options education — designed for working professionals who value discipline over hype.
          </p>

          <div className="optin-vsl-wrap optin-hero-stagger optin-hero-stagger--3">
            <div className="optin-vsl-frame">
              {videoPlaying ? (
                <iframe
                  className="optin-vsl-iframe"
                  src="https://www.youtube.com/embed/v_OQFCM7O88?autoplay=1&rel=0"
                  title="Traders Trusted Academy — Classroom & Options Hedging Overview"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  className="optin-vsl-poster"
                  onClick={() => setVideoPlaying(true)}
                  aria-label="Play program overview video"
                >
                  <Image
                    src="/instructor.png"
                    alt="Bharat Sharma teaching options hedging and risk management"
                    fill
                    priority
                    sizes="(max-width: 768px) 94vw, 780px"
                    className="optin-vsl-poster-img"
                  />
                  <div className="optin-vsl-overlay">
                    <span className="optin-play-btn" aria-hidden="true">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                    <span className="optin-vsl-label">Watch: How Our Risk-First Options System Works</span>
                  </div>
                  <div className="optin-vsl-badge">
                    <strong>4,500+</strong> Professionals Mentored · Live Orientation This Saturday
                  </div>
                </button>
              )}
            </div>
          </div>

          <div className="optin-cta-wrap optin-hero-stagger optin-hero-stagger--4">
            <button type="button" className="optin-cta-btn" onClick={scrollToForm}>
              <span>Reserve Your Seat &amp; Get Syllabus</span>
              <span className="optin-cta-icon" aria-hidden="true">↗</span>
            </button>
            <p className="optin-cta-note">
              Educational program · No guaranteed returns · Market risk applies
            </p>
          </div>
        </div>
      </header>

      {/* Scrolling Ticker Strip */}
      <div className="optin-ticker" aria-hidden="true">
        <div className="optin-ticker-track">
          {[0, 1].map((copy) => (
            <span className="optin-ticker-group" key={copy}>
              <span>Risk-First Options Education</span><b>✳</b>
              <span>Hedging &amp; Probability</span><b>✳</b>
              <span>Disciplined Position Sizing</span><b>✳</b>
              <span>Process Over Prediction</span><b>✳</b>
              <span>Only 5 Students Per Batch</span><b>✳</b>
            </span>
          ))}
        </div>
      </div>

      {/* 2. Who Is This For? (Deep Emerald-Teal) */}
      <section className="optin-who-section" aria-labelledby="who-title">
        <div className="optin-container">
          <div className="optin-section-head">
            <span className="optin-eyebrow">Program Fit</span>
            <h2 id="who-title">
              Who Is This <em className="content-highlight content-highlight--mint">Program</em> For?
            </h2>
            <p>
              We keep batches small (5 students) so every participant receives personal feedback on trade logic and risk control.
            </p>
          </div>

          <div className="optin-compare-grid">
            <div className="optin-compare-card optin-compare-card--yes optin-reveal" style={{ "--reveal-delay": "0ms" } as React.CSSProperties}>
              <h3>
                <span className="optin-mark-icon optin-mark-icon--yes" aria-hidden="true">✓</span>
                This Program IS For You If...
              </h3>
              <ul className="optin-compare-list">
                {forYouItems.map((item) => (
                  <li key={item}>
                    <span className="optin-mark-icon optin-mark-icon--yes" aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="optin-compare-card optin-compare-card--no optin-reveal" style={{ "--reveal-delay": "110ms" } as React.CSSProperties}>
              <h3>
                <span className="optin-mark-icon optin-mark-icon--no" aria-hidden="true">✕</span>
                This Program Is NOT For You If...
              </h3>
              <ul className="optin-compare-list">
                {notForYouItems.map((item) => (
                  <li key={item}>
                    <span className="optin-mark-icon optin-mark-icon--no" aria-hidden="true">✕</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="optin-who-footer">
            If you value structured learning, defined-risk spreads, and honest risk disclosure over flashy promises, you will feel right at home.
          </p>

          <div className="optin-cta-wrap">
            <button type="button" className="optin-cta-btn optin-cta-btn--teal" onClick={scrollToForm}>
              <span>Book 1:1 Rule-Based Option Hedging System</span>
              <span aria-hidden="true">↗</span>
            </button>
            <p className="optin-cta-note">
              No high-pressure sales calls · Structured educational guidance only
            </p>
          </div>
        </div>
      </section>

      {/* 3. Pain Points / Reality (3 + 2 Centered Grid) */}
      <section className="optin-reality-section" aria-labelledby="reality-title">
        <div className="optin-container">
          <div className="optin-section-head">
            <span className="optin-eyebrow">Reality of Trading</span>
            <h2 id="reality-title">
              The Problem Isn&apos;t Always the Market.{" "}
              <em className="content-highlight content-highlight--gold">It&apos;s the Approach.</em>
            </h2>
            <p>
              Most working professionals struggle in options not due to lack of intelligence, but due to fragmented information and emotional execution.
            </p>
          </div>

          <div className="optin-cards-flex">
            {roadblocks.map((item, idx) => (
              <article
                className="optin-pain-card optin-reveal"
                key={item.num}
                style={{ "--reveal-delay": `${idx * 90}ms` } as CSSProperties}
              >
                <div className="optin-card-visual">
                  <span className="optin-card-num">ISSUE {item.num}</span>
                  <AnimatedCardSvg type={item.svg} color="#72f4d9" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="optin-solution-tag">✓ Solution: {item.solution}</span>
              </article>
            ))}
          </div>

          <div className="optin-cta-wrap">
            <button type="button" className="optin-cta-btn" onClick={scrollToForm}>
              <span>Book 1:1 Rule-Based Option Hedging System</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. What Happens Inside — Complete 2-Part Curriculum */}
      <section className="optin-modules-section" id="curriculum" aria-labelledby="modules-title">
        <div className="optin-container">
          <div className="optin-section-head">
            <span className="optin-eyebrow">The Syllabus</span>
            <h2 id="modules-title">
              Inside the <em className="content-highlight content-highlight--mint">Professional</em> Option Selling Program
            </h2>
            <p>
              A structured curriculum covering Technical Analysis and Options Trading through 14 focused modules.
            </p>
            <div className="optin-curriculum-meta">
              <span>PROGRAM YEAR · 2026</span>
              <span>BY TRADERS TRUSTED ACADEMY</span>
            </div>
            <div className="optin-curriculum-badge" aria-hidden="true">
              <b>TTA</b>
              <span>TRADERS TRUSTED ACADEMY</span>
            </div>
          </div>

          <div className="optin-curriculum-part">
            <header className="optin-part-head">
              <span className="optin-part-label">PART 1</span>
              <h3>Technical Analysis</h3>
            </header>
            <div className="optin-modules-grid">
              {technicalModules.map((mod, idx) => (
                <article
                  className={`optin-module-card optin-reveal${mod.premium ? " optin-module-card--premium" : ""}`}
                  key={`ta-${mod.number}`}
                  style={{ borderTopColor: mod.color, "--reveal-delay": `${idx * 65}ms` } as CSSProperties}
                >
                  <div className="optin-module-top">
                    <span className="optin-module-num">MODULE {mod.number}</span>
                    <div className="optin-module-top-right">
                      {mod.premium && <span className="optin-premium-badge">★ PREMIUM</span>}
                      <span className="optin-module-icon" style={{ color: mod.color }}>
                        <CurriculumModuleIcon name={mod.icon} />
                      </span>
                    </div>
                  </div>
                  <h4 style={{ color: mod.color }}>{mod.title}</h4>
                  <p>{mod.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="optin-curriculum-part">
            <header className="optin-part-head">
              <span className="optin-part-label">PART 2</span>
              <h3>Options Trading</h3>
            </header>
            <div className="optin-modules-grid optin-modules-grid--options">
              {optionsModules.map((mod, idx) => (
                <article
                  className="optin-module-card optin-reveal"
                  key={`opt-${mod.number}`}
                  style={{ borderTopColor: mod.color, "--reveal-delay": `${idx * 65}ms` } as CSSProperties}
                >
                  <div className="optin-module-top">
                    <span className="optin-module-num">MODULE {mod.number}</span>
                    <span className="optin-module-icon" style={{ color: mod.color }}>
                      <CurriculumModuleIcon name={mod.icon} />
                    </span>
                  </div>
                  <h4 style={{ color: mod.color }}>{mod.title}</h4>
                  <p>{mod.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="optin-cta-wrap">
            <button type="button" className="optin-cta-btn" onClick={scrollToForm}>
              <span>Download Full 14-Module Syllabus</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4B. Visual Learning System (2 + 1 Image Cards — Deep Emerald) */}
      <section className="optin-visual-process-section" aria-labelledby="learning-visual-title">
        <div className="optin-container">
          <div className="optin-section-head">
            <span className="optin-eyebrow">The Learning Experience</span>
            <h2 id="learning-visual-title">
              Learn From the <em className="content-highlight content-highlight--gold">Process</em> Behind the Trade
            </h2>
            <p>
              Understand how professional decision-making is structured — from volatility analysis to systematic risk review.
            </p>
          </div>

          <div className="optin-visual-process-grid">
            {learningVisuals.map((item, idx) => (
              <article
                className="optin-visual-process-card optin-reveal"
                key={item.title}
                style={{ "--reveal-delay": `${idx * 100}ms` } as CSSProperties}
              >
                <div className="optin-visual-img-box">
                  <Image src={item.image} alt={item.imageAlt} width={280} height={160} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="optin-cta-wrap">
            <button type="button" className="optin-cta-btn optin-cta-btn--teal" onClick={scrollToForm}>
              <span>Explore Curriculum &amp; Apply</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4C. Inside the Academy — Image Gallery Section (Deep Emerald) */}
      <section className="optin-gallery-section" id="gallery" aria-labelledby="optin-gallery-title">
        <div className="optin-container">
          <div className="optin-section-head">
            <span className="optin-eyebrow">Inside the Academy</span>
            <h2 id="optin-gallery-title">
              Moments From Our <em className="content-highlight content-highlight--blue">Learning Community</em>
            </h2>
            <p>
              A glimpse into the workshops, mentorship sessions, and professional gatherings that define the Traders Trusted experience.
            </p>
          </div>

          <div className="optin-gallery-grid">
            {academyMoments.map((moment, idx) => (
              <figure
                className="optin-gallery-card optin-reveal"
                key={moment.src}
                style={{ "--reveal-delay": `${idx * 70}ms` } as CSSProperties}
              >
                <div className="optin-gallery-media">
                  <ShimmerImage src={moment.src} alt={moment.title} />
                </div>
                <figcaption>
                  <span>{moment.title}</span>
                  <span style={{ color: "#8ac8ff" }} aria-hidden="true">↗</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4D. Student Stories & Live Classroom Videos (3 + 2 Centered Grid) */}
      <section className="optin-videos-section" aria-labelledby="optin-videos-title">
        <div className="optin-container">
          <div className="optin-section-head">
            <span className="optin-eyebrow">Student Feedback &amp; Sessions</span>
            <h2 id="optin-videos-title">
              Real <em className="content-highlight content-highlight--coral">Classroom</em> &amp; Student Experiences
            </h2>
            <p>
              Hear directly from learners applying structured options hedging and risk management.
            </p>
          </div>

          <div className="optin-cards-flex">
            {studentVideos.map((video, idx) => (
              <article
                className="optin-video-card optin-reveal"
                key={video.id}
                style={{ "--reveal-delay": `${idx * 80}ms` } as CSSProperties}
              >
                <StudentVideoFacade id={video.id} title={video.title} />
                <div className="optin-video-caption">
                  <span>{video.tag}</span>
                  <h3>{video.title}</h3>
                </div>
              </article>
            ))}
          </div>

          <div className="optin-cta-wrap">
            <button type="button" className="optin-cta-btn" onClick={scrollToForm}>
              <span>Reserve Your Seat Now</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. Meet Your Instructor (Deep Emerald-Teal) */}
      <section className="optin-mentor-section" aria-labelledby="mentor-title">
        <div className="optin-container">
          <div className="optin-mentor-card optin-reveal">
            <div className="optin-mentor-photo-wrap">
              <Image
                src="/bharat-instructor.png"
                alt="Bharat Sharma — Founder, Mentor & Trader"
                fill
                sizes="(max-width: 860px) 92vw, 380px"
                className="optin-mentor-photo"
              />
            </div>
            <div>
              <span className="optin-eyebrow">Meet Your Instructor</span>
              <h2 id="mentor-title" style={{ margin: "0 0 12px", fontSize: "clamp(26px, 3vw, 34px)", color: "#f4fbf9" }}>
                Bharat <em className="content-highlight content-highlight--gold">Sharma</em> — Founder &amp; Mentor
              </h2>
              <p className="optin-mentor-quote">
                &ldquo;A Mentor Should Teach From the Market, Not Just From a Book.&rdquo;
              </p>
              <p className="optin-mentor-bio">
                Bharat Sharma is an NISM-qualified professional, active trader, and investor with 10+ years of practical experience across Forex, Stock, and Cryptocurrency markets. His practical, live-market approach helps traders master risk management, options selling, and hedging strategies for independent, rule-based decisions.
              </p>
              <div className="optin-mentor-stats">
                <div className="optin-stat-box">
                  <strong>10+</strong>
                  <span>Years Market Experience</span>
                </div>
                <div className="optin-stat-box">
                  <strong>5,000+</strong>
                  <span>Students Mentored</span>
                </div>
                <div className="optin-stat-box">
                  <strong>100%</strong>
                  <span>Practical &amp; Live Focus</span>
                </div>
              </div>
              <button type="button" className="optin-cta-btn optin-cta-btn--teal" onClick={scrollToForm}>
                <span>Meet the Trainer in Live Orientation</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5B. Value Stack / Offer Box */}
      <section className="optin-value-section" aria-labelledby="value-stack-title">
        <div className="optin-container--narrow">
          <h2 id="value-stack-title" className="optin-value-kicker">
            Total value of this session:
          </h2>
          <ul className="optin-value-list">
            <li>
              30-Minute 1:1 Risk &amp; Options Audit with Bharat Sharma
              <span className="optin-value-strike">₹5,000/-</span>
            </li>
            <li>
              Complete 14-Module Technical &amp; Option Selling Roadmap
              <span className="optin-value-strike">₹3,000/-</span>
            </li>
            <li>
              Position Sizing, Calculators &amp; Strategy Diagnosis
              <span className="optin-value-strike">₹2,000/-</span>
            </li>
          </ul>

          <div className="optin-value-box foil-card optin-reveal" {...getFoilPointerProps()}>
            <span className="rainbow-border-glow" aria-hidden="true" />
            <span className="rainbow-border-spin" aria-hidden="true" />
            <span className="foil-sheet" aria-hidden="true" />
            <span className="foil-glare" aria-hidden="true" />
            <span className="optin-value-box-label" style={{ position: "relative", zIndex: 1 }}>TOTAL REAL VALUE:</span>
            <span className="optin-value-box-total" style={{ position: "relative", zIndex: 1 }}>₹10,000</span>
            <span className="optin-value-box-sub" style={{ position: "relative", zIndex: 1 }}>Your Investment Today:</span>
            <span className="optin-value-box-price" style={{ position: "relative", zIndex: 1 }}>₹299/-</span>
          </div>

          <button
            type="button"
            className="optin-cta-btn optin-value-cta"
            onClick={scrollToForm}
          >
            <span>Book Your Options Orientation — Just ₹299</span>
          </button>

          <p className="optin-value-urgency">Hurry — only 5 seats in a batch.</p>
          <p className="optin-value-closing">Click the button. We will see you on the other side.</p>
        </div>
      </section>

      {/* 6. Inline Opt-In Form */}
      <section className="optin-form-section" id="optin-form" aria-labelledby="inline-optin-title">
        <div className="optin-container">
          <div className="optin-inline-card optin-reveal">
            <div className="optin-section-head" style={{ marginBottom: "24px" }}>
              <span className="optin-eyebrow">Explore Program &amp; Curriculum</span>
              <h2 id="inline-optin-title">Request Syllabus &amp; Call Back</h2>
              <p>
                Receive the detailed 14-module syllabus brochure PDF and speak with our admissions counselor.
              </p>
            </div>

            {submitError && (
              <div
                role="alert"
                style={{
                  padding: "12px 16px",
                  borderRadius: "10px",
                  marginBottom: "18px",
                  background: "rgba(255, 110, 110, 0.14)",
                  border: "1px solid rgba(255, 110, 110, 0.45)",
                  color: "#ffb4b4",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                {submitError}
              </div>
            )}

            {submitted && (
              <div
                style={{
                  padding: "14px 16px",
                  borderRadius: "10px",
                  marginBottom: "20px",
                  background: "rgba(8, 209, 177, 0.14)",
                  border: "1px solid rgba(8, 209, 177, 0.4)",
                  color: "#72f4d9",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                ✓ Request received! Your syllabus PDF download has started and you are being redirected to the{" "}
                <a href={COURSE_REDIRECT_URL} style={{ color: "#ffd166", textDecoration: "underline" }}>
                  course page
                </a>
                .
              </div>
            )}

            {mounted ? (
              <form className="lead-form" onSubmit={handleLeadSubmit}>
                <div className="optin-form-row">
                  <label className="lead-field">
                    <span className="lead-field-label">
                      Full Name <span className="required-mark" aria-hidden="true">*</span>
                    </span>
                    <span className="lead-control">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="8" r="3.5" />
                        <path d="M5 20c.5-3.5 3-5.5 7-5.5s6.5 2 7 5.5" />
                      </svg>
                      <input id="optin-name-input" name="name" type="text" placeholder="e.g. Ramesh Kumar" autoComplete="name" data-lpignore="true" required />
                    </span>
                  </label>

                  <label className="lead-field">
                    <span className="lead-field-label">
                      Phone / WhatsApp <span className="required-mark" aria-hidden="true">*</span>
                    </span>
                    <span className="lead-control">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7 3.5 10 3l2 4.5-2 1.7a15 15 0 0 0 4.8 4.8l1.7-2L21 14l-.5 3c-.2 1.1-1.2 2-2.4 2A15.5 15.5 0 0 1 5 5.9c0-1.2.9-2.2 2-2.4Z" />
                      </svg>
                      <input
                        name="phone"
                        type="tel"
                        placeholder="10-digit WhatsApp number"
                        autoComplete="tel"
                        inputMode="tel"
                        pattern="[0-9+() -]{10,}"
                        data-lpignore="true"
                        required
                      />
                    </span>
                  </label>
                </div>

                <label className="lead-field lead-experience-field">
                  <span className="lead-field-label">Trading Experience Level</span>
                  <select name="experience" defaultValue="Beginner (0-1 years)">
                    <option>Beginner (0-1 years)</option>
                    <option>Intermediate (1-3 years)</option>
                    <option>Experienced Options Trader (3+ years)</option>
                  </select>
                </label>

                <button type="submit" className="optin-cta-btn" style={{ width: "100%", marginTop: "4px" }} disabled={submitting}>
                  <span>{submitting ? "Submitting..." : "Request Syllabus & Call Back"}</span>
                  <span className="optin-cta-icon" aria-hidden="true">↗</span>
                </button>
                <div className="optin-form-trust">
                  <span>✓ Instant PDF Syllabus</span>
                  <span>✓ No High-Pressure Sales</span>
                  <span>✓ Structured Guidance Only</span>
                </div>
              </form>
            ) : (
              <div style={{ minHeight: "310px", display: "grid", placeItems: "center", color: "#93a9bf", fontSize: "14px" }}>
                Loading enrollment form...
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="optin-faq-section" aria-labelledby="optin-faq-title">
        <div className="optin-container--narrow">
          <div className="optin-section-head">
            <span className="optin-eyebrow">Transparent Answers</span>
            <h2 id="optin-faq-title">Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {faqItems.map((item, index) => (
              <FAQItem key={item.question} number={`0${index + 1}`} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Footer — Same as Home Page */}
      <footer className="academy-footer">
        <div className="journey-inner">
          <div className="footer-main-grid">
            <div className="footer-brand-block">
              <Link className="brand footer-brand" href="/" aria-label="Traders Trusted Academy home">
                <Image className="brand-logo brand-logo-footer" src="/traders-trusted-logo.png" alt="Traders Trusted Academy" width={967} height={594} />
              </Link>
              <p>India&apos;s premier mentorship institute for institutional option selling, non-directional hedging, and quantitative risk management. Built for disciplined working professionals and serious traders.</p>
              <div className="footer-rating"><span aria-label="5 stars">★★★★★</span><strong>4.9/5</strong><i /><span className="footer-rating-caption">2,500+ Alumni Mentored</span></div>
            </div>
            <div className="footer-nav-block">
              <h3>Explore</h3>
              <a href="#curriculum">Curriculum <span>›</span></a>
              <a href="#gallery">Academy Gallery <span>›</span></a>
              <a href="#optin-form">Request Syllabus <span>›</span></a>
              <a href="#value-stack-title">Live Orientation <span>›</span></a>
              <a href="#mentor-title">Meet Bharat Sharma <span>›</span></a>
              <a href="#optin-faq-title">FAQs <span>›</span></a>
              <Link href="/">Main Academy Page <span>›</span></Link>
            </div>
            <div className="footer-contact-block">
              <h3>Campus &amp; Location</h3>
              <strong>Traders Trusted Academy</strong>
              <p>Krishna Nagar Colony, Alambagh, Lucknow, Uttar Pradesh, India</p>
              <a className="map-link" href="https://maps.google.com/?q=Traders+Trusted+Academy,+Krishna+Nagar+Colony,+Alambagh,+Lucknow,+Uttar+Pradesh,+India" target="_blank" rel="noreferrer">Open on Google Maps <span>↗</span></a>
              <a className="footer-whatsapp" href="https://wa.me/919559421062?text=I%20want%20to%20join%20course" target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><small>WhatsApp: +91 9559421062</small></a>
            </div>
            <div className="footer-app-block">
              <h3>Mobile App &amp; Learning</h3>
              <p>Access live class recordings, trading journals, and mentorship webinars right from your smartphone.</p>
              <span className="play-store-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#34a853" d="M3.4 2.8 14 12 3.4 21.2c-.3-.3-.4-.7-.4-1.2V4c0-.5.1-.9.4-1.2Z" /><path fill="#4285f4" d="m14 12 3.2-2.8 3.1 1.8c1 .6 1 1.5 0 2.1l-3.1 1.8L14 12Z" /><path fill="#fbbc04" d="m3.4 2.8 13.8 6.4L14 12 3.4 2.8Z" /><path fill="#ea4335" d="M3.4 21.2 14 12l3.2 2.8-13.8 6.4Z" /></svg>
                <span><small>Download on</small><strong>Google Play Store</strong></span>
              </span>
              <h4>Connect With Us Across Official Channels</h4>
              <div className="social-list">
                <a href="https://www.facebook.com/TradersTrustedAcademy" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.3H7.6V13h2.7v8h3.1Z" fill="currentColor" /></svg>Facebook</a>
                <a href="https://www.instagram.com/traderstrustedacademy/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="optin-instagram-mark" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse"><stop stopColor="#feda75" /><stop offset=".35" stopColor="#fa7e1e" /><stop offset=".65" stopColor="#d62976" /><stop offset="1" stopColor="#4f5bd5" /></linearGradient></defs><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="url(#optin-instagram-mark)" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="url(#optin-instagram-mark)" strokeWidth="2" /><circle cx="17.6" cy="6.7" r="1.2" fill="#d62976" /></svg>Instagram</a>
                <a href="https://t.me/traderstrustedacademyNo1" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21.5 3.4-3.3 16c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.2-8.3c.4-.4-.1-.6-.6-.2L5.7 12.9.8 11.4c-1.1-.3-1.1-1.1.2-1.6l19.1-7.4c.9-.3 1.7.2 1.4 1Z" fill="currentColor" /></svg>Telegram</a>
                <a href="https://wa.me/919559421062?text=I%20want%20to%20join%20course" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.7a8 8 0 0 1-11.8 7l-4.2 1.1 1.1-4A8 8 0 1 1 20 11.7Z" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M9 8.3c.3-.5.6-.5.9-.5l.6 1.5c.1.3 0 .5-.2.7l-.5.5c.6 1.2 1.5 2 2.7 2.6l.5-.6c.2-.2.4-.3.7-.2l1.5.7c.3.1.4.3.3.6-.2 1-1 1.6-2 1.6-2.4 0-5.8-3.2-5.8-5.7 0-.5.5-1 1.3-1.2Z" fill="currentColor" /></svg>WhatsApp</a>
                <a href="https://www.youtube.com/@traderstrustedacademy4all" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15.4V8.6l6 3.4-6 3.4Z" fill="currentColor" /></svg>YouTube</a>
                <span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="2.4" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M9 5h6M10 18.5h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>Mobile App</span>
                <a href="https://maps.google.com/?q=Traders+Trusted+Academy,+Lucknow,+India" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="10" r="2.2" fill="currentColor" /></svg>Google Map</a>
              </div>
            </div>
          </div>
          <div className="footer-disclosures">
            <p><strong>Educational Disclaimer:</strong> Traders Trusted Academy is an independent educational mentorship provider. All course modules, strategies, live charts, and case studies are strictly for informational and educational purposes. We do not provide SEBI-registered stock advisory, buy/sell tips, portfolio management, or financial investment advice.</p>
            <p><strong>Risk Warning:</strong> Trading derivatives (options and futures) involves substantial financial risk and is not suitable for all retail participants. Past performance and historical case study analyses do not guarantee future market outcomes. Capital preservation and disciplined risk-per-trade management must remain the individual student&apos;s sole responsibility.</p>
          </div>
          <div className="footer-legal"><span>© 2026 Traders Trusted Academy. All rights reserved.</span><div><span>Privacy Policy</span><span>Terms of Education</span><span>Refund Policy</span><span>Risk Disclosure</span></div></div>
        </div>
      </footer>

    </div>
  );
}
