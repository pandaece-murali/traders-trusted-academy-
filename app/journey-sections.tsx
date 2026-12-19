import Image from "next/image";
import ScheduleSection from "./schedule-section";
import RiskCardStack from "./risk-card-stack";
import FAQItem from "./faq-item";

const riskPoints = [
  {
    title: "Options Involve Substantial Risk",
    description:
      "Trading options entails significant risk of capital loss. Unmanaged positions can result in rapid losses. You must never trade with money you cannot afford to lose.",
  },
  {
    title: "Educational Outcomes Depend on Discipline",
    description:
      "Completing a program does not automatically make you profitable. Success depends on your discipline, risk control, practice, and personal emotional control.",
  },
  {
    title: "No Guaranteed Returns",
    description:
      "Traders Trusted Academy does NOT offer fixed return schemes, tips, advisory calls, or profit guarantees. Anyone claiming guaranteed market returns is misrepresenting reality.",
  },
  {
    title: "Past Performance Disclosures",
    description:
      "Historical strategy performance or case study reviews shown in class do not guarantee future market behavior. Market dynamics shift over time.",
  },
  {
    title: "Defined Risk Still Involves Loss",
    description:
      "Defined-risk spreads cap the maximum loss, but a trade can still lose its full defined risk. Position sizing and exit rules remain essential.",
  },
];

const questions = [
  {
    question: "Is this program suitable for complete beginners?",
    answer: "Yes. While having basic familiarity with stock markets helps, Module 01 begins with core options mechanics, terminologies, and foundational concepts before advancing to spread building.",
  },
  {
    question: "What exactly will I learn in this program?",
    answer: "You will learn defined-risk option selling strategies (Credit Spreads, Iron Condors), implied volatility evaluation, strike selection using statistical probability, portfolio hedging, position sizing, and trade adjustment rules.",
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
    question: "What risks are involved in options selling?",
    answer: "Unhedged option selling exposes traders to unlimited risk. However, our program focuses exclusively on defined-risk spread structures where maximum loss is known and capped prior to trade entry.",
  },
  {
    question: "Do I need previous options trading experience?",
    answer: "No prior options trading experience is required. However, having a demat account and basic knowledge of equity markets will accelerate your progress.",
  },
  {
    question: "How does mentorship and support work?",
    answer: "Students get access to weekly live Q&A webinars, trade log reviews, and a dedicated student portal for submitting market analysis for mentor feedback.",
  },
  {
    question: "What learning material is included?",
    answer: "Includes lifetime access to structured video modules, PDF rule sheets, position sizing Excel calculators, risk management templates, and case study archives.",
  },
];

const academyVideos = [
  { id: "tubPq3XGTcY", title: "Age 16: Shubham’s Options Hedging Feedback", highlight: "Shubham’s", accent: "mint" },
  { id: "OIwG_3SXdN8", title: "Neha’s Options Hedging Course Feedback", highlight: "Neha’s", accent: "coral" },
  { id: "eHHu-9W9b-0", title: "Mahesh’s Options Hedging Feedback", highlight: "Mahesh’s", accent: "gold" },
];

export default function JourneySections() {
  return (
    <>
      <section className="shorts-section" id="case-study-reels" aria-labelledby="shorts-title">
        <header className="journey-inner shorts-heading">
          <div className="shorts-copy">
            <span className="journey-eyebrow"><span /> FOLLOW OUR <strong>JOURNEY</strong></span>
            <h2 id="shorts-title">Daily Insights on <span className="content-highlight content-highlight--coral content-highlight--gradient">YouTube Shorts</span></h2>
            <p>Short-form education. Real market breakdowns. No hype — just structured learning in 60 seconds or less.</p>
          </div>
          <span className="shorts-section-mark" aria-hidden="true"><strong>SHORTS</strong> <b>↗</b></span>
        </header>
        <div className="journey-inner video-grid" aria-label="Options education student stories">
          {academyVideos.map((video) => (
            <article className="video-card" key={video.id}>
              <iframe
                id={`youtube-video-${video.id}`}
                className="youtube-video-embed"
                data-exclusive-youtube="true"
                src={`https://www.youtube.com/embed/${video.id}?rel=0&controls=1&playsinline=1&enablejsapi=1`}
                title={video.title}
                loading="lazy"
                sandbox="allow-scripts allow-same-origin allow-presentation"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
              <div className="video-card-caption">
                <span>STUDENT STORY</span>
                <h3>{video.title.slice(0, video.title.indexOf(video.highlight))}<span className={`content-highlight content-highlight--${video.accent}`}>{video.highlight}</span>{video.title.slice(video.title.indexOf(video.highlight) + video.highlight.length)}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ScheduleSection />

      <section className="transparency-section" aria-labelledby="transparency-title">
        <div className="journey-inner">
          <header className="journey-heading transparency-heading">
            <span className="journey-eyebrow"><span /> RADICAL TRANSPARENCY</span>
            <h2 id="transparency-title">Let&apos;s Talk About <span className="content-highlight content-highlight--gold content-highlight--gradient">Risk Honestly.</span></h2>
            <p>We believe in full transparency. Financial education should empower you with realistic expectations rather than dangerous promises.</p>
          </header>
          <RiskCardStack cards={riskPoints} />
        </div>
      </section>

      <section className="instructor-section" id="meet-bharat" aria-labelledby="instructor-title">
        <div className="journey-inner instructor-layout">
          <div className="instructor-image-wrap">
            <Image src="/bharat-instructor.png" alt="Bharat Sharma speaking at a podium" width={476} height={636} sizes="(max-width: 760px) 80vw, 40vw" />
            <span className="instructor-image-label">BHARAT SHARMA <i /> FOUNDER &amp; MENTOR</span>
          </div>
          <div className="instructor-copy">
            <span className="journey-eyebrow"><span /> MEET YOUR INSTRUCTOR</span>
            <h2 id="instructor-title">Bharat <span className="content-highlight content-highlight--gold content-highlight--gradient">Sharma</span></h2>
            <p className="instructor-role">Founder, Mentor &amp; Trader</p>
            <blockquote>&ldquo;A Mentor Should Teach From the Market, Not Just From a Book.&rdquo;</blockquote>
            <p>Bharat Sharma is an NISM-qualified professional, active trader, and crypto investor with 10+ years of practical experience across the Forex, Stock, and Cryptocurrency markets. He strongly believes that trading education should come from real market experience, not just theory.</p>
            <p>Having trained 5,000+ students globally through offline and online classes, his practical and live market approach focuses on helping traders understand market analysis, risk management, options trading, and hedging strategies, empowering them to make independent, rule-based decisions.</p>
            <div className="instructor-stats">
              <div><strong>10+</strong><span>Years Market Experience</span></div>
              <div><strong>5,000+</strong><span>Students Mentored</span></div>
              <div><strong>100%</strong><span>Practical &amp; Live Focus</span></div>
            </div>
            <a className="orientation-link" href="https://wa.me/919559421062" target="_blank" rel="noreferrer">Meet the trainer in live orientation <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className="faq-section" id="faqs" aria-labelledby="faq-title">
        <div className="journey-inner">
          <header className="journey-heading">
            <span className="journey-eyebrow"><span /> TRANSPARENT ANSWERS</span>
            <h2 id="faq-title">Frequently Asked <span className="content-highlight content-highlight--gold content-highlight--gradient">Questions</span></h2>
            <p>Everything you need to know about our program before deciding to enroll.</p>
          </header>
          <div className="question-grid">
            {questions.map((item, index) => (
              <FAQItem key={item.question} number={`0${index + 1}`} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>
      </section>

      <section className="next-step-section" aria-labelledby="next-step-title">
        <div className="next-step-orbit" aria-hidden="true" />
        <div className="journey-inner next-step-inner">
          <span className="journey-eyebrow"><span /> TAKE THE NEXT STEP</span>
          <h2 id="next-step-title">Build Understanding Before <span className="content-highlight content-highlight--mint content-highlight--gradient">Taking Decisions.</span></h2>
          <p>Explore the curriculum, understand the methodology, and decide whether the program is right for your learning goals.</p>
          <div className="next-step-actions">
            <a href="#syllabus-download"><span className="cta-label">Explore program <span aria-hidden="true">↗</span></span></a>
            <a href="https://wa.me/919559421062" target="_blank" rel="noreferrer"><span className="cta-label">Talk to the team <span aria-hidden="true">↗</span></span></a>
          </div>
          <small>Educational program · No guaranteed returns · Market risk applies</small>
        </div>
      </section>

      <footer className="academy-footer">
        <div className="journey-inner">
          <div className="footer-main-grid">
            <div className="footer-brand-block">
              <a className="brand footer-brand" href="#top" aria-label="Traders Trusted Academy home"><Image className="brand-logo brand-logo-footer" src="/traders-trusted-logo.png" alt="Traders Trusted Academy" width={967} height={594} /></a>
              <p>India&apos;s premier mentorship institute for institutional option selling, non-directional hedging, and quantitative risk management. Built for disciplined working professionals and serious traders.</p>
              <div className="footer-rating"><span aria-label="5 stars">★★★★★</span><strong>4.9/5</strong><i /><span className="footer-rating-caption">2,500+ Alumni Mentored</span></div>
            </div>
            <div className="footer-nav-block">
              <h3>Explore</h3>
              <a href="#curriculum">Curriculum <span>›</span></a>
              <a href="#philosophy">Philosophy <span>›</span></a>
              <a href="#curriculum">6-Phase Syllabus <span>›</span></a>
              <a href="#learning-title">Live Trading Floor <span>›</span></a>
              <a href="#case-study-reels">Case Study Reels <span>›</span></a>
              <a href="#meet-bharat">Meet Bharat Sharma <span>›</span></a>
              <a href="#faqs">FAQs <span>›</span></a>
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
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#34a853" d="M3.4 2.8 14 12 3.4 21.2c-.3-.3-.4-.7-.4-1.2V4c0-.5.1-.9.4-1.2Z"/><path fill="#4285f4" d="m14 12 3.2-2.8 3.1 1.8c1 .6 1 1.5 0 2.1l-3.1 1.8L14 12Z"/><path fill="#fbbc04" d="m3.4 2.8 13.8 6.4L14 12 3.4 2.8Z"/><path fill="#ea4335" d="M3.4 21.2 14 12l3.2 2.8-13.8 6.4Z"/></svg>
                <span><small>Download on</small><strong>Google Play Store</strong></span>
              </span>
              <h4>Connect With Us Across Official Channels</h4>
              <div className="social-list">
                <a href="https://www.facebook.com/TradersTrustedAcademy" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.3H7.6V13h2.7v8h3.1Z" fill="currentColor"/></svg>Facebook</a>
                <a href="https://www.instagram.com/traderstrustedacademy/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="instagram-mark" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse"><stop stopColor="#feda75"/><stop offset=".35" stopColor="#fa7e1e"/><stop offset=".65" stopColor="#d62976"/><stop offset="1" stopColor="#4f5bd5"/></linearGradient></defs><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="url(#instagram-mark)" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="url(#instagram-mark)" strokeWidth="2"/><circle cx="17.6" cy="6.7" r="1.2" fill="#d62976"/></svg>Instagram</a>
                <a href="https://t.me/traderstrustedacademyNo1" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21.5 3.4-3.3 16c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.2-8.3c.4-.4-.1-.6-.6-.2L5.7 12.9.8 11.4c-1.1-.3-1.1-1.1.2-1.6l19.1-7.4c.9-.3 1.7.2 1.4 1Z" fill="currentColor"/></svg>Telegram</a>
                <a href="https://wa.me/919559421062?text=I%20want%20to%20join%20course" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.7a8 8 0 0 1-11.8 7l-4.2 1.1 1.1-4A8 8 0 1 1 20 11.7Z" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="M9 8.3c.3-.5.6-.5.9-.5l.6 1.5c.1.3 0 .5-.2.7l-.5.5c.6 1.2 1.5 2 2.7 2.6l.5-.6c.2-.2.4-.3.7-.2l1.5.7c.3.1.4.3.3.6-.2 1-1 1.6-2 1.6-2.4 0-5.8-3.2-5.8-5.7 0-.5.5-1 1.3-1.2Z" fill="currentColor"/></svg>WhatsApp</a>
                <a href="https://www.youtube.com/@traderstrustedacademy4all" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15.4V8.6l6 3.4-6 3.4Z" fill="currentColor"/></svg>YouTube</a>
                <span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="2.4" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="M9 5h6M10 18.5h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>Mobile App</span>
                <a href="https://maps.google.com/?q=Traders+Trusted+Academy,+Lucknow,+India" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" fill="none" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="10" r="2.2" fill="currentColor"/></svg>Google Map</a>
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
    </>
  );
}
