import LearningCard from "./learning-card";
import LearningVideoEmbed from "./learning-video-embed";

const learningPoints = [
  {
    title: "Live Case Studies & Past Trade Reviews",
    highlightedPhrase: "Case Studies",
    accent: "mint",
    description:
      "Analyze how real options positions behaved during high volatility and gap days.",
    image: "/learning/case-studies.svg",
    imageAlt: "Illustration of a trader reviewing market charts and data",
  },
  {
    title: "Adjustment Decision Trees",
    highlightedPhrase: "Decision Trees",
    accent: "gold",
    description:
      "Learn exactly when to roll, adjust, or close a position without guesswork.",
    image: "/learning/adjustment-decisions.svg",
    imageAlt: "Illustration of a trader studying strategy outcomes",
  },
  {
    title: "Journaling & Feedback Loops",
    highlightedPhrase: "Feedback Loops",
    accent: "coral",
    description:
      "Submit your trade logic for constructive mentor review and refinement.",
    image: "/learning/trade-journal.svg",
    imageAlt: "Illustration of a checked trading journal and checklist",
  },
] as const;

const learningVideos = [
  { id: "v_OQFCM7O88", title: "Classroom session with students" },
  { id: "FwkMHuhBOnw", title: "Live market practical session" },
];

export default function LearningSection() {
  return (
    <section className="learning-section" aria-labelledby="learning-title">
      <div className="learning-inner">
        <header className="learning-heading">
          <div className="learning-heading-copy">
            <span className="learning-eyebrow"><span /> THE LEARNING EXPERIENCE</span>
            <h2 id="learning-title">Learn From the <span className="content-highlight content-highlight--mint content-highlight--gradient">Process</span><br />Behind the Trade</h2>
          </div>
          <p>Understand how professional decision-making is structured — from initial market volatility analysis and strategy selection to systematic risk management and trade review.</p>
        </header>

        <div className="learning-content-grid">
          <div className="learning-video-grid" aria-label="Learning experience videos">
            {learningVideos.map((video) => (
              <article className="learning-video-card" key={video.id}>
                <LearningVideoEmbed id={video.id} title={video.title} />
                <h3>{video.title}</h3>
              </article>
            ))}
          </div>

          <div className="learning-grid">
            {learningPoints.map((point, index) => (
              <LearningCard key={point.title} {...point} index={index} />
            ))}
          </div>
        </div>

        <aside className="educational-notice">
          <span className="notice-mark" aria-hidden="true">i</span>
          <p><strong>Educational Notice:</strong> Educational content only. Market outcomes vary and no return is guaranteed. Options trading carries substantial risk of loss.</p>
        </aside>
      </div>
    </section>
  );
}
