"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import AcademyGallerySection from "../academy-gallery-section";
import FAQItem from "../faq-item";
import { getFoilPointerProps } from "../foil-pointer";
import HighlightReveal from "../highlight-reveal";
import IconEntrance from "../icon-entrance";
import PressRipple from "../press-ripple";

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

const legalPolicies: Record<string, { title: string; updated: string; paragraphs: string[] }> = {
  "Privacy Policy": {
    title: "Privacy Policy",
    updated: "Effective Date: 30 December 2026",
    paragraphs: [
      "1. Introduction — Traders Trusted Academy (\"we\", \"our\", or \"us\") respects your privacy and is committed to protecting the personal information you provide through our website. This Privacy Policy explains how we collect, use and protect information when you visit our website, enquire about our educational programs, book a 1:1 consultation or enrol in our options trading education program. Website: https://www.traderstrustedacademy.org/",
      "2. Information We Collect — When you interact with our website or educational services, we may collect information that you voluntarily provide, including: Name, Mobile number, Email address, Course enquiry details, Consultation booking information, and Payment transaction details. We may also collect basic technical information relating to website visits and usage where applicable.",
      "3. How We Use Your Information — Your information may be used to: Respond to course enquiries; Process educational program registrations; Coordinate 1:1 consultation bookings; Share course information and learning-related updates; Communicate about educational sessions; Provide customer support; Maintain payment and registration records; and Improve our website and educational services.",
      "4. Payment Information — Payments for educational services and consultation bookings may be processed through third-party payment providers. Payment processing is subject to the respective provider's privacy and security policies.",
      "5. Sharing of Information — We do not sell or rent personal information. Information may be shared with relevant service providers where necessary to process payments, manage registrations, communicate with students or provide educational services.",
      "6. Data Security — We take reasonable measures to protect personal information against unauthorized access, misuse, alteration or disclosure. However, no internet-based transmission or storage system can be guaranteed to be completely secure.",
      "7. Data Retention — Personal information may be retained for as long as reasonably necessary to manage enquiries, educational registrations, transactions and applicable legal requirements.",
      "8. Your Privacy Rights — Subject to applicable laws, you may request access to, correction of or deletion of your personal information, or withdraw consent where applicable.",
      "9. Third-Party Websites — Our website may contain links to external websites and payment platforms. We are not responsible for the privacy policies or practices of those third-party services.",
      "10. Changes to This Policy — We may update this Privacy Policy from time to time. Updated versions will be published on our website.",
      "11. Contact Information — For privacy-related enquiries, please contact Traders Trusted Academy through the Contact section of our official website. Website: https://www.traderstrustedacademy.org/ | Address: Krishna Nagar Colony, Alambagh, Lucknow, Uttar Pradesh, India.",
    ],
  },
  "Terms of Education": {
    title: "Terms of Education",
    updated: "Effective Date: 30 December 2026",
    paragraphs: [
      "1. Acceptance of Terms — By accessing the Traders Trusted Academy website, booking a consultation or enrolling in an educational program, you agree to these Terms of Education.",
      "2. About Our Educational Programs — Traders Trusted Academy provides structured financial market education, with a focus on options trading, option selling, hedging, technical analysis and risk management. Technical Analysis: Secrets of Candlesticks, Elliott Wave, Liquidity Concept, Institutional Entry Modules, Volume Spread Analysis, Order Flow. Options Trading: Credit Spreads, Hedging Techniques, Iron Condors, Strike Selection, Theta and Time Decay, Trade Adjustments, Position Sizing, Capital Protection.",
      "3. Educational Purpose Only — All courses, learning materials, live sessions, market demonstrations and case studies are provided strictly for educational and informational purposes. Traders Trusted Academy is an independent educational mentorship provider. We do not provide SEBI-registered stock advisory services, buy/sell tips, portfolio management or personalized financial investment advice through this educational program.",
      "4. Consultation and Registration — The website advertises a 1:1 consultation booking for ₹299. Students are responsible for reviewing the consultation details and applicable payment information before completing a booking. Course enrolment and consultation bookings are subject to confirmation through the academy's official communication channels.",
      "5. Learning Materials and Course Access — Depending on the educational program, learning resources include: Structured video modules; PDF rule sheets; Position sizing Excel calculators; Risk management templates; Educational case study archives; Live interactive review sessions; and Trade journaling and mentor feedback. The website advertises lifetime access to structured learning materials. Access is subject to the availability of the relevant course and learning platform.",
      "6. Student Responsibilities — Students are expected to: Provide accurate registration information; Participate responsibly in educational sessions; Use learning materials for personal educational purposes; Understand the risks associated with derivatives trading; and Make independent trading and financial decisions.",
      "7. Intellectual Property — All educational content, course videos, presentations, PDFs, calculators, templates, branding and other learning materials are protected by applicable intellectual property laws. Students may not reproduce, redistribute, resell, publish or commercially exploit these materials without prior written permission.",
      "8. No Guarantee of Results — Completion of an educational program does not guarantee trading profits, financial returns or a specific level of trading performance. Individual learning outcomes depend on understanding, practice, discipline and personal application. Past performance and historical case studies do not guarantee future results.",
      "9. Limitation of Responsibility — Students remain responsible for their independent trading decisions and associated financial outcomes. Traders Trusted Academy does not guarantee market outcomes or accept responsibility for trading losses resulting from independent market participation, subject to applicable law. Nothing in these terms excludes liability that cannot legally be excluded.",
      "10. Changes to Educational Programs — Course content, learning schedules and educational arrangements may be updated when necessary. Relevant changes will be communicated through appropriate academy communication channels.",
      "11. Governing Law — These terms are governed by the applicable laws of India.",
      "12. Contact Information — Traders Trusted Academy, Krishna Nagar Colony, Alambagh, Lucknow, Uttar Pradesh, India. For educational enquiries, please use the Contact section of the official website. Website: https://www.traderstrustedacademy.org/",
    ],
  },
  "Refund Policy": {
    title: "Refund Policy",
    updated: "Effective Date: 30 December 2026",
    paragraphs: [
      "1. Overview — Traders Trusted Academy provides educational programs focused on options trading, option selling, hedging, technical analysis and risk management. This Refund Policy explains how refund-related enquiries concerning educational program registrations and consultation bookings are handled.",
      "2. Consultation Booking — The website advertises a 1:1 consultation booking at ₹299. Before completing payment, customers should review the consultation details and confirm the booking arrangements.",
      "3. Educational Program Payments — Students should carefully review the educational program, included learning materials and applicable payment details before completing enrolment.",
      "4. Refund Requests — Students who wish to request a refund should contact Traders Trusted Academy through the Contact section of the official website. Please provide: Full name used during registration; Registered mobile number or email address; Name of the educational program or consultation; Payment transaction reference; and Reason for the refund request.",
      "5. Review of Refund Requests — Refund requests will be reviewed based on the nature of the transaction, service or educational access provided, applicable payment terms and relevant consumer protection laws. Where a payment has been duplicated, made in error or relates to a service that cannot be delivered, the academy may review the transaction and determine an appropriate resolution in accordance with applicable law.",
      "6. Consultation and Session Changes — For consultation or educational session-related requests, students should contact the academy through its official website to discuss the applicable arrangements. Any rescheduling or cancellation will be subject to confirmation by the academy and applicable legal requirements.",
      "7. Payment Processing — Where a refund is approved, the processing method and expected timeline will be communicated to the customer. Actual crediting time may depend on the payment provider and banking institution.",
      "8. Important Notice — This policy does not remove or restrict any consumer rights available under applicable Indian law.",
      "9. Policy Updates — Traders Trusted Academy may update this policy when necessary. The latest version will be published on the official website.",
      "10. Contact Information — Traders Trusted Academy, Krishna Nagar Colony, Alambagh, Lucknow, Uttar Pradesh, India. For refund-related enquiries, please use the Contact section of: https://www.traderstrustedacademy.org/",
    ],
  },
  "Risk Disclosure": {
    title: "Risk Disclosure",
    updated: "Effective Date: 30 December 2026",
    paragraphs: [
      "1. Important Risk Warning — Trading in financial markets, particularly Futures and Options (F&O), involves substantial financial risk and is not suitable for every individual. Traders Trusted Academy provides educational and mentorship programs to help individuals understand options trading, hedging, probability, technical analysis and risk management.",
      "2. Educational Purpose Only — All educational materials, strategies, live market demonstrations, charts, examples and case studies are provided strictly for informational and educational purposes. Traders Trusted Academy is an independent educational mentorship provider. The academy does not provide SEBI-registered stock advisory services, buy/sell tips, portfolio management or personalized financial investment advice through its educational programs.",
      "3. Risk of Options Trading — Options and derivatives trading involve significant risks, including: Partial or complete loss of trading capital; Sudden market price movements; High market volatility; Liquidity-related risks; Unexpected overnight market gaps; Changes in option premiums; Margin requirements; Expiry-related risks; and Substantial losses from incorrect position management. Even defined-risk strategies can result in the loss of the full amount of risk allocated to a position.",
      "4. No Guaranteed Returns — Traders Trusted Academy does not promise or guarantee: Fixed monthly income; Guaranteed trading profits; Guaranteed investment returns; Specific portfolio growth; or Guaranteed success after course completion. Past performance, historical trading examples, student experiences and case studies do not guarantee future market outcomes.",
      "5. Educational Examples and Case Studies — Any trading examples, historical market analysis, profit and loss statements, strategy demonstrations or educational case studies displayed on the website or during training are provided for learning purposes. They should not be considered a promise of future performance or an instruction to replicate a particular trade. Individual trading results may vary depending on market conditions, capital, experience, discipline and risk management.",
      "6. Capital Protection and Individual Responsibility — Students are responsible for their own financial and trading decisions. Before participating in derivatives trading, individuals should: Understand the financial risks involved; Evaluate their financial position; Understand the maximum potential loss of a strategy; Apply appropriate position sizing; Follow suitable risk management practices; and Avoid trading with borrowed money or funds required for essential expenses.",
      "7. Market Conditions — Financial markets are influenced by economic developments, government policies, interest rates, geopolitical events, liquidity and other unpredictable factors. No educational strategy can eliminate market risk or guarantee a particular outcome.",
      "8. Independent Decision-Making — The purpose of our educational programs is to develop independent understanding of options trading, hedging and risk management. Students must independently evaluate all financial decisions and should seek appropriate professional guidance where necessary.",
      "9. Acceptance of Risk — By accessing our educational materials, enrolling in our programs or participating in educational sessions, you acknowledge that: Derivatives trading involves substantial financial risk; Trading losses are possible; Educational content does not constitute personalized financial advice; No trading profit or return is guaranteed; and You are responsible for your independent financial and trading decisions.",
      "10. Contact Information — Traders Trusted Academy, Krishna Nagar Colony, Alambagh, Lucknow, Uttar Pradesh, India. Website: https://www.traderstrustedacademy.org/ For enquiries, please use the Contact section of the official website.",
    ],
  },
};

export default function OptinClient() {
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [activePolicy, setActivePolicy] = useState<string | null>(null);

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

  return (
    <div className="optin-page">
      <div className="optin-scroll-progress" aria-hidden="true" />
      <div className="optin-fixed-top-cta" role="region" aria-label="Quick booking bar">
        <div className="optin-fixed-cta-inner">
          <div className="optin-fixed-cta-copy">
            <span className="optin-fixed-dot" aria-hidden="true" />
            <span>Admission Open · Only 5 Students Per Batch</span>
          </div>
          <Link className="optin-fixed-cta-btn" href="/orientation#ori-form">
            <span>Book 1:1 Call @ ₹299/-</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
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
            <Link className="optin-cta-btn" href="/orientation#ori-form">
              <span>Book 1:1 Call For Rule-Based Tested Option Hedging System In Just ₹299/-</span>
              <span className="optin-cta-icon" aria-hidden="true">↗</span>
            </Link>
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
            <Link className="optin-cta-btn optin-cta-btn--teal" href="/orientation#ori-form">
              <span>Book 1:1 Call For Rule-Based Tested Option Hedging System In Just ₹299/-</span>
              <span aria-hidden="true">↗</span>
            </Link>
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
            <Link className="optin-cta-btn" href="/orientation#ori-form">
              <span>Book 1:1 Call For Rule-Based Tested Option Hedging System In Just ₹299/-</span>
              <span aria-hidden="true">↗</span>
            </Link>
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
            <Link className="optin-cta-btn" href="/orientation#ori-form">
              <span>Book 1:1 Call For Rule-Based Tested Option Hedging System In Just ₹299/-</span>
              <span aria-hidden="true">↗</span>
            </Link>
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
            <Link className="optin-cta-btn optin-cta-btn--teal" href="/orientation#ori-form">
              <span>Book 1:1 Call For Rule-Based Tested Option Hedging System In Just ₹299/-</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <AcademyGallerySection />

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
            <Link className="optin-cta-btn" href="/orientation#ori-form">
              <span>Book 1:1 Call For Rule-Based Tested Option Hedging System In Just ₹299/-</span>
              <span aria-hidden="true">↗</span>
            </Link>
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
              <Link className="optin-cta-btn optin-cta-btn--teal" href="/orientation#ori-form">
                <span>Book 1:1 Call For Rule-Based Tested Option Hedging System In Just ₹299/-</span>
                <span aria-hidden="true">↗</span>
              </Link>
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

          <Link
            className="optin-cta-btn optin-value-cta"
            href="/orientation#ori-form"
          >
            <span>Book 1:1 Call For Rule-Based Tested Option Hedging System In Just ₹299/-</span>
          </Link>

          <p className="optin-value-urgency">Hurry — only 5 seats in a batch.</p>
          <p className="optin-value-closing">Click the button. We will see you on the other side.</p>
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
      <footer className="academy-footer optin-footer">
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
              <Link href="/orientation#ori-form">Book 1:1 Orientation <span>›</span></Link>
              <a href="#value-stack-title">Live Orientation <span>›</span></a>
              <Link href="/book-now">Book 1:1 Call <span>›</span></Link>
              <a href="#mentor-title">Meet Bharat Sharma <span>›</span></a>
              <a href="#optin-faq-title">FAQs <span>›</span></a>
              <Link href="/" className="footer-home-link" aria-label="Best Options Trading Program in Lucknow">Best Options Trading Program in Lucknow</Link>
            </div>
            <div className="footer-contact-block">
              <h3>Campus &amp; Location</h3>
              <strong>Traders Trusted Academy</strong>
              <p>Krishna Nagar Colony, Alambagh, Lucknow, Uttar Pradesh, India</p>
            </div>
          </div>
          <div className="footer-disclosures">
            <p><strong>Educational Disclaimer:</strong> Traders Trusted Academy is an independent educational mentorship provider. All course modules, strategies, live charts, and case studies are strictly for informational and educational purposes. We do not provide SEBI-registered stock advisory, buy/sell tips, portfolio management, or financial investment advice.</p>
            <p><strong>Risk Warning:</strong> Trading derivatives (options and futures) involves substantial financial risk and is not suitable for all retail participants. Past performance and historical case study analyses do not guarantee future market outcomes. Capital preservation and disciplined risk-per-trade management must remain the individual student&apos;s sole responsibility.</p>
          </div>
          <div className="footer-legal">
            <span>© 2026 Traders Trusted Academy. All rights reserved.</span>
            <div>
              {Object.keys(legalPolicies).map((policy) => (
                <button
                  key={policy}
                  type="button"
                  onClick={() => setActivePolicy(policy)}
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    color: "inherit",
                    font: "inherit",
                    cursor: "pointer",
                    textDecoration: "underline",
                    textUnderlineOffset: "3px",
                  }}
                >
                  {policy}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {activePolicy && legalPolicies[activePolicy] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          onClick={() => setActivePolicy(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            background: "rgba(3, 16, 13, 0.78)",
            backdropFilter: "blur(6px)",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(620px, 100%)",
              maxHeight: "82vh",
              overflowY: "auto",
              borderRadius: "18px",
              padding: "28px 26px",
              background: "linear-gradient(155deg, #0b352c 0%, #06211c 100%)",
              border: "1px solid rgba(114, 244, 217, 0.34)",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.5)",
              color: "#e6f5f1",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", marginBottom: "14px" }}>
              <div>
                <h2 id="policy-modal-title" style={{ margin: 0, fontSize: "22px", fontWeight: 800, color: "#f4fbf9" }}>
                  {legalPolicies[activePolicy].title}
                </h2>
                <p style={{ margin: "4px 0 0", fontSize: "12.5px", color: "#72f4d9" }}>
                  {legalPolicies[activePolicy].updated}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close policy dialog"
                onClick={() => setActivePolicy(null)}
                style={{
                  background: "rgba(114, 244, 217, 0.12)",
                  border: "1px solid rgba(114, 244, 217, 0.3)",
                  color: "#f4fbf9",
                  borderRadius: "999px",
                  width: "34px",
                  height: "34px",
                  fontSize: "20px",
                  lineHeight: 1,
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                ×
              </button>
            </div>
            <div style={{ display: "grid", gap: "12px", fontSize: "14.5px", lineHeight: 1.65, color: "#c4ddd6" }}>
              {legalPolicies[activePolicy].paragraphs.map((text, idx) => (
                <p key={idx} style={{ margin: 0 }}>{text}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="optin-fixed-bottom-cta" role="region" aria-label="Offer booking bar">
        <div className="optin-fixed-cta-inner">
          <div className="optin-fixed-bottom-copy">
            <strong>Rule-Based Option Hedging 1:1 Call</strong>
            <span>
              <s>₹10,000</s> <b>₹299/-</b> · Only 5 seats per batch
            </span>
          </div>
          <Link className="optin-fixed-cta-btn" href="/orientation#ori-form">
            <span>Book Now in ₹299/-</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

    </div>
  );
}
