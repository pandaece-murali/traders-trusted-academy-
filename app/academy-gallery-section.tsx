"use client";

import { useEffect, useState } from "react";
import ShimmerImage from "./shimmer-image";

const academyMoments = [
  { title: "28 Dec 2026 • Net +₹3,353.43", src: "/images/academy/pnl-28-dec.jpg" },
  { title: "22–28 Dec 2026 • Net +₹11,850.47", src: "/images/academy/pnl-22-28-dec.jpg" },
  { title: "18–28 Dec 2026 • Net +₹6,094.74", src: "/images/academy/pnl-18-28-dec.jpg" },
  { title: "14–28 Dec 2026 • Net +₹10,889.22", src: "/images/academy/pnl-14-28-dec.jpg" },
  { title: "01–28 Dec 2026 • Net +₹49,070.48", src: "/images/academy/pnl-01-28-dec.jpg" },
];

export default function AcademyGallerySection() {
  const [growthCount, setGrowthCount] = useState(1);

  useEffect(() => {
    let current = 1;
    const stepMs = 55;
    const timer = setInterval(() => {
      current += 1;
      if (current >= 30) {
        setGrowthCount(30);
        clearInterval(timer);
        return;
      }
      setGrowthCount(current);
    }, stepMs);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="academy-gallery" aria-labelledby="academy-gallery-title">
      <div className="academy-gallery-inner">
        <header className="academy-gallery-heading">
          <div className="academy-gallery-heading-copy">
            <span className="academy-gallery-eyebrow"><span /> INSIDE THE <strong>ACADEMY</strong></span>
            <h2 id="academy-gallery-title">Verified Results From Our <span className="content-highlight content-highlight--blue content-highlight--gradient">Learning Community</span></h2>
          </div>
          <p>A transparent look at real Profit &amp; Loss statements and consistent trading performance from our Traders Trusted Academy community.</p>
        </header>

        <div className="academy-gallery-viewport">
        <div className="academy-gallery-grid">
          {academyMoments.map((moment) => (
            <figure className="academy-moment" key={moment.src}>
              <ShimmerImage src={moment.src} alt={moment.title} />
              <figcaption style={{ background: "#ffffff", color: "#0b2239", border: "1px solid rgba(8, 209, 177, 0.45)" }}>
                <span style={{ color: "#0b2239", fontWeight: 700 }}>{moment.title}</span>
                <span className="gallery-arrow" aria-hidden="true" style={{ color: "#087c6d", borderColor: "rgba(8, 124, 109, 0.35)" }}>↗</span>
              </figcaption>
            </figure>
          ))}
          <figure className="academy-moment academy-moment--growth">
            <div className="growth-milestone-screen">
              <div className="growth-milestone-badge">
                <span className="growth-pulse-dot" aria-hidden="true" />
                1 MONTH MILESTONE
              </div>
              <div className="growth-milestone-value">
                <strong>+{growthCount}%</strong>
                <span>Portfolio Growth</span>
              </div>
              <div className="growth-chart-wrap" aria-hidden="true">
                <svg viewBox="0 0 260 150" className="growth-chart-svg">
                  <defs>
                    <linearGradient id="growthAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#08d1b1" stopOpacity="0.42" />
                      <stop offset="100%" stopColor="#08d1b1" stopOpacity="0.02" />
                    </linearGradient>
                    <linearGradient id="growthLineGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#08f7ce" />
                    </linearGradient>
                  </defs>
                  <line x1="16" y1="35" x2="244" y2="35" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                  <line x1="16" y1="75" x2="244" y2="75" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                  <line x1="16" y1="115" x2="244" y2="115" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                  <path
                    className="growth-area-path"
                    d="M16 126 L58 112 L96 104 L138 82 L182 58 L236 22 L236 136 L16 136 Z"
                    fill="url(#growthAreaGrad)"
                  />
                  <path
                    className="growth-line-path"
                    d="M16 126 L58 112 L96 104 L138 82 L182 58 L236 22"
                    fill="none"
                    stroke="url(#growthLineGrad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle className="growth-end-dot" cx="236" cy="22" r="6" fill="#08f7ce" />
                </svg>
              </div>
              <p className="growth-milestone-copy">
                Approx. 30% Growth Milestone Achieved in 1 Month with Just 2 Lots &amp; ₹1,75,000 Capital Used.
              </p>
              <div className="growth-milestone-stats">
                <span>2 Lots</span>
                <span>₹1,75,000 Capital</span>
                <span>1 Month</span>
              </div>
            </div>
            <figcaption style={{ background: "#ffffff", color: "#0b2239", border: "1px solid rgba(8, 209, 177, 0.45)" }}>
              <span style={{ color: "#0b2239", fontWeight: 700 }}>1 Month • ~30% Growth Milestone</span>
              <span className="gallery-arrow" aria-hidden="true" style={{ color: "#087c6d", borderColor: "rgba(8, 124, 109, 0.35)" }}>↗</span>
            </figcaption>
          </figure>
        </div>
        </div>
      </div>
    </section>
  );
}
