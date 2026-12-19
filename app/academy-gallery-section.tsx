"use client";

import ShimmerImage from "./shimmer-image";

const academyMoments = [
  { title: "Workshop session", src: "https://traderstrustedacademy.org/main1.png" },
  { title: "Trading setup", src: "https://traderstrustedacademy.org/2nd.png" },
  { title: "Female analyst", src: "https://traderstrustedacademy.org/side2.png" },
  { title: "Trading journal", src: "https://traderstrustedacademy.org/down1.png" },
  { title: "Group celebration", src: "https://traderstrustedacademy.org/down2.png" },
  { title: "Certificate", src: "https://traderstrustedacademy.org/down3.png" },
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
              <figcaption><span>{moment.title}</span><span className="gallery-arrow" aria-hidden="true">↗</span></figcaption>
            </figure>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
