"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

type LearningCardProps = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  index: number;
  highlightedPhrase: string;
  accent: "mint" | "gold" | "coral";
};

export default function LearningCard({ title, description, image, imageAlt, index, highlightedPhrase, accent }: LearningCardProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(index === 0);
  const highlightAt = title.indexOf(highlightedPhrase);
  const highlightedTitle = highlightAt < 0
    ? title
    : <>{title.slice(0, highlightAt)}<span className={`content-highlight content-highlight--${accent}`}>{highlightedPhrase}</span>{title.slice(highlightAt + highlightedPhrase.length)}</>;

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    let observer: IntersectionObserver | undefined;
    const observeAtViewportCenter = () => {
      observer?.disconnect();
      const edge = Math.round(window.innerHeight * 0.44);
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setFlipped(true);
            } else if (entry.rootBounds && entry.boundingClientRect.bottom < entry.rootBounds.top) {
              setFlipped(false);
            }
          });
        },
        { rootMargin: `-${edge}px 0px -${edge}px 0px`, threshold: 0 },
      );
      observer.observe(scene);
    };

    observeAtViewportCenter();
    window.addEventListener("resize", observeAtViewportCenter);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observeAtViewportCenter);
    };
  }, []);

  const tiltTowardPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${y * -5}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${x * 5}deg`);
  };

  const resetTilt = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <div ref={sceneRef} className={`learning-card-scene${flipped ? " is-flipped" : ""}`} onPointerMove={tiltTowardPointer} onPointerLeave={resetTilt}>
      <div className="learning-card-tilt">
        <button
          className="learning-card-flipper"
          type="button"
          aria-label={`${flipped ? "Show front of" : "Flip over"} ${title}`}
          aria-pressed={flipped}
          onClick={() => setFlipped((current) => !current)}
        >
          <span className="learning-card-face learning-card-front" aria-hidden={flipped}>
            <span className="learning-check" aria-hidden="true">&#10003;</span>
            <span className="learning-card-front-copy">
              <span className="learning-card-title">{highlightedTitle}</span>
              <span className="learning-card-description">{description}</span>
            </span>
            <span className="learning-flip-hint">Scroll or click to explore <span aria-hidden="true">&#8635;</span></span>
          </span>
          <span className="learning-card-face learning-card-back" aria-hidden={!flipped}>
            <img src={image} alt={imageAlt} loading="lazy" />
            <span className="learning-card-back-title">{highlightedTitle}</span>
            <span className="learning-flip-hint">Keep scrolling or click to return <span aria-hidden="true">&#8635;</span></span>
          </span>
        </button>
      </div>
    </div>
  );
}
