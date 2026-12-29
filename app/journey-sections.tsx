import Image from "next/image";
import ScheduleSection from "./schedule-section";
import RiskCardStack from "./risk-card-stack";
import FAQItem from "./faq-item";
import JourneyVideoEmbed from "./journey-video-embed";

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
              <JourneyVideoEmbed id={video.id} title={video.title} />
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
              <a className="map-link" href="https://maps.app.goo.gl/ADSjEVLVRNyx4m1V9" target="_blank" rel="noreferrer">Open on Google Maps <span aria-hidden="true">↗</span></a>
              <a className="footer-whatsapp" href="https://api.whatsapp.com/send/?phone=919559421062&amp;text=I+want+to+join+course&amp;type=phone_number&amp;app_absent=0" target="_blank" rel="noreferrer"><span>WhatsApp</span><small>WhatsApp: +91 9559421062</small></a>
            </div>
            <div className="footer-app-block">
              <h3>Mobile App &amp; Learning</h3>
              <p>Access live class recordings, trading journals, and mentorship webinars right from your smartphone.</p>
              <a className="play-store-badge" href="https://play.google.com/store/apps/details?id=co.barney.walee&pcampaignid=web_share" target="_blank" rel="noreferrer" aria-label="Download on Google Play Store">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#34a853" d="M3.2 2.6c-.3.3-.5.8-.5 1.4v16c0 .6.2 1.1.5 1.4L12 12z"/><path fill="#4285f4" d="m12 12 3 3 4.2-2.4c1.2-.7 1.2-1.8 0-2.5L15 7.7z"/><path fill="#fbbc04" d="m12 12 3-4.3-9.8-5.6c-.7-.4-1.4-.4-2 0z"/><path fill="#ea4335" d="m12 12-8.8 9.4c.5.4 1.2.4 2 0l9.8-5.6z"/></svg>
                <span><small>Download on</small><strong>Google Play Store</strong></span>
              </a>
              <h4>Connect With Us Across Official Channels</h4>
              <div className="social-list">
                <a href="https://www.facebook.com/TradersTrustedAcademy" target="_blank" rel="noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21z"/></svg>Facebook</a>
                <a href="https://www.instagram.com/traderstrusted_academy?utm_source=qr&hvrq=MTF0cGx3ejVpaGc1" target="_blank" rel="noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="instagram-gradient" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#ffdc80"/><stop offset=".5" stopColor="#f77737"/><stop offset="1" stopColor="#c13584"/></linearGradient></defs><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="url(#instagram-gradient)" strokeWidth="2.3"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="url(#instagram-gradient)" strokeWidth="2.2"/><circle cx="17.7" cy="6.6" r="1.3" fill="#f77737"/></svg>Instagram</a>
                <a href="https://t.me/traderstrustedacademyNo1" target="_blank" rel="noreferrer" aria-label="Telegram"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.7 4.2 18.5 20c-.2 1.1-.9 1.3-1.8.8l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.2-8.3c.4-.4-.1-.6-.6-.2L6 13.4l-5-1.6c-1.1-.4-1.1-1.1.2-1.6l19.4-7.5c.9-.3 1.6.2 1.1 1.5z"/></svg>Telegram</a>
                <a href="https://api.whatsapp.com/send/?phone=919559421062&amp;text=I+want+to+join+course&amp;type=phone_number&amp;app_absent=0" target="_blank" rel="noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a9.8 9.8 0 0 0-8.4 14.9L2.2 22l5.3-1.4A10 10 0 1 0 12 2zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-3.1.8.8-3-.2-.3A8 8 0 1 1 12 19.8zm4.4-5.9c-.2-.1-1.5-.8-1.7-.9s-.4-.1-.6.1-.7.9-.9 1.1-.3.2-.5.1a6.6 6.6 0 0 1-2-1.2 7.3 7.3 0 0 1-1.4-1.7c-.2-.3 0-.4.1-.5l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.1 5 5 0 0 0 1 2.5 11.5 11.5 0 0 0 4.4 3.9c.6.3 1.1.5 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2s.2-1.1.1-1.2-.2-.2-.5-.3z"/></svg>WhatsApp</a>
                <a href="https://www.youtube.com/@official_tta" target="_blank" rel="noreferrer" aria-label="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12z"/></svg>YouTube</a>
                <a href="https://play.google.com/store/apps/details?id=co.barney.walee&pcampaignid=web_share" target="_blank" rel="noreferrer" aria-label="Mobile App"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M10 18.5h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>Mobile App</a>
                <a href="https://maps.app.goo.gl/ADSjEVLVRNyx4m1V9" target="_blank" rel="noreferrer" aria-label="Google Map"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>Google Map</a>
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
