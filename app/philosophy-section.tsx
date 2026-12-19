"use client";

import { useEffect, useRef, useState } from "react";

const principles = [
  {
    title: "Probability First",
    stop: "PROBABILITY",
    icon: "probability",
    description:
      "Understand statistical probability, implied volatility percentile, and market structure before even considering entering a setup.",
  },
  {
    title: "Risk Before Reward",
    stop: "RISK",
    icon: "risk",
    description:
      "Learn how defined-risk structures, position sizing, and maximum portfolio heat dictate long-term capital preservation.",
  },
  {
    title: "Structured Decision Making",
    stop: "PROCESS",
    icon: "structure",
    description:
      "Replace impulsive, emotional market entry with a repeatable 5-step rule sheet covering entry, adjustment, and exit triggers.",
  },
  {
    title: "Continuous Learning",
    stop: "REVIEW",
    icon: "learning",
    description:
      "Develop durable trading skills through practical case studies, past market review, trade journaling, and constructive instructor feedback.",
  },
];

const stopProgress = [0.125, 0.375, 0.625, 0.875];

function PrincipleIcon({ name }: { name: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...common}>
      {name === "probability" && <><path d="M5 25V7M5 25h23" /><path d="m8 21 5-6 4 3 8-10" /><circle cx="25" cy="8" r="2" /></>}
      {name === "risk" && <><path d="M16 4 27 9v7c0 6-4.5 10-11 13C9.5 26 5 22 5 16V9l11-5Z" /><path d="m11 16 3.2 3.2L21 12" /></>}
      {name === "structure" && <><rect x="5" y="5" width="22" height="22" rx="4" /><path d="m9 11 1.5 1.5L13 10M16 11h7M9 19l1.5 1.5L13 18M16 19h7" /></>}
      {name === "learning" && <><path d="M16 25s-9-4.5-9-12V6l9 3 9-3v7c0 7.5-9 12-9 12Z" /><path d="m12 16 2.5 2.5L20 13" /><path d="M12 28h8" /></>}
    </svg>
  );
}

export default function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const [reachedStops, setReachedStops] = useState<boolean[]>([false, false, false, false]);

  useEffect(() => {
    const section = sectionRef.current;
    const route = routeRef.current;
    if (!section || !route) return;

    const routeLength = route.getTotalLength();
    route.style.strokeDasharray = `${routeLength} ${routeLength}`;
    route.style.strokeDashoffset = `${routeLength}`;
    let progress = 0;
    let scrollFrame = 0;

    const paint = () => {
      const bounds = section.getBoundingClientRect();
      const journeyDistance = bounds.height + window.innerHeight;
      progress = Math.max(0, Math.min(1, (window.innerHeight - bounds.top) / journeyDistance));
      route.style.strokeDashoffset = `${routeLength * (1 - progress)}`;
      setReachedStops((current) => {
        const next = stopProgress.map((stop) => progress >= stop);
        return current.every((value, index) => value === next[index]) ? current : next;
      });
      scrollFrame = 0;
    };

    const onScroll = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(paint);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    paint();

    return () => {
      window.cancelAnimationFrame(scrollFrame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="philosophy-section" id="philosophy" ref={sectionRef} aria-labelledby="philosophy-title">
      <div className="philosophy-inner">
        <header className="philosophy-heading">
          <span className="philosophy-eyebrow"><span className="philosophy-eyebrow-dot" aria-hidden="true" /><strong className="philosophy-eyebrow-prefix">OUR</strong><strong>CORE PHILOSOPHY</strong></span>
          <h2 id="philosophy-title">A More <span className="content-highlight content-highlight--mint content-highlight--gradient">Disciplined</span> Way to Learn Options</h2>
          <p>We replace speculation, luck, and emotional stress with systematic risk evaluation and mathematical probability.</p>
        </header>

        <div className="philosophy-route" aria-label="Four principles in the options learning process">
          <svg className="route-svg" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
            <path className="route-underlay" d="M500 0 C500 70 390 65 500 125 C620 195 615 305 500 375 C395 440 390 560 500 625 C610 690 620 810 500 875 C420 920 500 960 500 1000" />
            <path className="route-progress" ref={routeRef} pathLength="1" strokeDasharray="1" strokeDashoffset="1" d="M500 0 C500 70 390 65 500 125 C620 195 615 305 500 375 C395 440 390 560 500 625 C610 690 620 810 500 875 C420 920 500 960 500 1000" />
            {[125, 375, 625, 875].map((cy, index) => (
              <circle className={`route-node${reachedStops[index] ? " is-reached" : ""}`} key={cy} cx="500" cy={cy} r="13" />
            ))}
          </svg>
          <div className="principle-list">
            {principles.map((principle, index) => (
              <article className={`principle-row${index % 2 ? " row-left" : " row-right"}`} key={principle.title}>
                <div className={`principle-card${reachedStops[index] ? " is-reached" : ""}`}>
                  <span className="principle-number">0{index + 1}</span>
                  <span className="principle-icon"><PrincipleIcon name={principle.icon} /></span>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </div>
                <div className="principle-stop" aria-hidden={!reachedStops[index]}>
                  <span className={`stop-label${reachedStops[index] ? " is-reached" : ""}`}>{principle.stop}</span>
                  <span className={`stop-point${reachedStops[index] ? " is-reached" : ""}`} />
                </div>
                <span className="principle-spacer" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
        <div className="philosophy-end"><span /> A PROCESS YOU CAN REPEAT <span /></div>
      </div>
    </section>
  );
}
