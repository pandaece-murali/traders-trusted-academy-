"use client";

import { useEffect, useState } from "react";

const schedule = [
  {
    time: "MONDAY (30 MIN)",
    title: "Review & Plan",
    emphasis: "implied volatility rank",
    description:
      "Analyze market implied volatility rank, calculate expected ranges, and prepare potential credit spread levels.",
    note: "Pre-market / After office",
  },
  {
    time: "TUE–WED (15 MIN)",
    title: "Monitor & Learn",
    emphasis: "delta health and time decay progression",
    description:
      "Quick check on delta health and time decay progression during designated non-working intervals.",
    note: "Passive theta decay",
  },
  {
    time: "THURSDAY (30 MIN)",
    title: "Manage & Execute",
    emphasis: "pre-planned rules",
    description:
      "Execute pre-planned rules for profit taking or position adjustments according to your risk framework.",
    note: "Rule-based management",
  },
  {
    time: "WEEKEND (1–2 HRS)",
    title: "Reflect & Improve",
    emphasis: "journal trade logic",
    description:
      "Attend live interactive review sessions, journal trade logic, and participate in community Q&A.",
    note: "Structured learning",
  },
];

function ScheduleIcon({ index }: { index: number }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" {...common}>
      {index === 0 && <><rect x="3.5" y="5" width="17" height="16" rx="2" /><path d="M7.5 3v4M16.5 3v4M3.5 10h17M7.5 14h3M7.5 17h6" /></>}
      {index === 1 && <><path d="M4 19V5M4 19h17" /><path d="m7 15 4-4 3 2 6-7" /><path d="M16 6h4v4" /></>}
      {index === 2 && <><circle cx="12" cy="12" r="8.5" /><path d="m8 12 2.5 2.5L16.5 9M12 3.5V2M20.5 12H22" /></>}
      {index === 3 && <><rect x="5" y="3.5" width="14" height="17" rx="2" /><path d="M9 8h6M9 12h6M9 16h3M7 3.5v-1M17 3.5v-1" /></>}
    </svg>
  );
}

export default function ScheduleSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".schedule-item");
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleItems = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleItems[0]) {
          setActiveIndex(Number((visibleItems[0].target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-35% 0px -40% 0px", threshold: [0, 0.25, 0.5, 0.75] },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="schedule-section" aria-labelledby="schedule-title">
      <div className="journey-inner schedule-layout">
        <header className="journey-heading schedule-intro">
          <span className="journey-eyebrow schedule-eyebrow"><span className="schedule-eyebrow-dot" aria-hidden="true" /><strong>BUILT FOR YOUR SCHEDULE</strong></span>
          <h2 id="schedule-title">Designed Around <span className="content-highlight content-highlight--mint content-highlight--gradient">Real Life</span> — Not Screen Time</h2>
          <p>Options education should complement your career and personal life, not demand 6 hours of daily chart watching.</p>
          <div className="schedule-progress schedule-progress-visible" aria-live="polite">
            <strong className="schedule-progress-count">
              <span className="schedule-progress-current">{String(activeIndex + 1).padStart(2, "0")}</span>
              <small>OF {String(schedule.length).padStart(2, "0")}</small>
            </strong>
            <span className="schedule-progress-meta">
              <span className="schedule-progress-caption">WEEKLY RHYTHM</span>
              <span className="schedule-progress-track" aria-hidden="true">
                {schedule.map((item, index) => (
                  <i className={index <= activeIndex ? "is-complete" : ""} key={item.time} />
                ))}
              </span>
            </span>
          </div>
        </header>
        <div className="schedule-list">
          {schedule.map((item, index) => (
            <article
              className={`schedule-item${index === activeIndex ? " is-active" : ""}`}
              data-index={index}
              key={item.time}
            >
              <div className="schedule-marker"><span>0{index + 1}</span></div>
              <div className="schedule-copy">
                <span className="schedule-icon"><ScheduleIcon index={index} /></span>
                <span className="schedule-time">{item.time}</span>
                <h3>{item.title}</h3>
                <p>{item.description.split(item.emphasis)[0]}<strong>{item.emphasis}</strong>{item.description.split(item.emphasis)[1]}</p>
                <small>{item.note}</small>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
