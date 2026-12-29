"use client";

import ShimmerImage from "./shimmer-image";

const academyMoments = [
  { title: "28 Dec 2026 • Net +₹3,353.43", src: "/images/academy/pnl-28-dec.jpg" },
  { title: "22–28 Dec 2026 • Net +₹11,850.47", src: "/images/academy/pnl-22-28-dec.jpg" },
  { title: "18–28 Dec 2026 • Net +₹6,094.74", src: "/images/academy/pnl-18-28-dec.jpg" },
  { title: "14–28 Dec 2026 • Net +₹10,889.22", src: "/images/academy/pnl-14-28-dec.jpg" },
  { title: "01–28 Dec 2026 • Net +₹49,070.48", src: "/images/academy/pnl-01-28-dec.jpg" },
  { title: "01 Jan–28 Dec 2026 • Net +₹8,256.60", src: "/images/academy/pnl-jan-dec.jpg" },
];

export default function AcademyGallerySection() {
  return (
    <section className="academy-gallery" aria-labelledby="academy-gallery-title">
      <div className="academy-gallery-inner">
        <header className="academy-gallery-heading">
          <div className="academy-gallery-heading-copy">
            <span className="academy-gallery-eyebrow"><span /> INSIDE THE <strong>ACADEMY</strong></span>
            <h2 id="academy-gallery-title">Moments From Our <span className="content-highlight content-highlight--blue content-highlight--gradient">Learning Community</span></h2>
          </div>
          <p>A glimpse into the workshops, mentorship sessions, and professional gatherings that define the Traders Trusted experience.</p>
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
        </div>
        </div>
      </div>
    </section>
  );
}
