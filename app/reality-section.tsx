"use client";

import { useEffect, useRef, useState } from "react";

const FRAME_COUNT = 48;
const FRAME_PATH = "/reality-frames/frame-";

const concerns = [
  {
    quote: "I don't know where to start.",
    description:
      "Too much conflicting information, endless social media strategies, and unstructured video channels create noise and confusion.",
    solution: "Step-by-step roadmap",
  },
  {
    quote: "One bad decision ruins my confidence.",
    description:
      "Without a clearly defined risk framework, emotional reactions take over, leading to panic exits or holding losing positions too long.",
    solution: "Defined risk rules",
  },
  {
    quote: "I don't have all day to watch charts.",
    description:
      "Working professionals need structured options learning that respects full-time careers rather than requiring full-day screen fatigue.",
    solution: "Time-efficient framework",
  },
  {
    quote: "I want to understand — not follow tips.",
    description:
      "Blindly following Telegram tips or alert services builds dependency. True confidence comes from understanding the logic yourself.",
    solution: "Independent capability",
  },
];

export default function RealitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!section || !canvas || !context) return;

    const frames = Array.from({ length: FRAME_COUNT }, (_, index) => {
      const image = new window.Image();
      image.src = `${FRAME_PATH}${String(index).padStart(3, "0")}.svg`;
      return image;
    });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let targetFrame = 0;
    let currentFrame = 0;
    let animationId = 0;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      drawFrame();
    };

    const drawFrame = () => {
      const lower = Math.floor(currentFrame);
      const upper = Math.min(FRAME_COUNT - 1, lower + 1);
      const blend = currentFrame - lower;
      context.clearRect(0, 0, width, height);
      const draw = (index: number, alpha: number) => {
        const image = frames[index];
        if (!image.complete || !image.naturalWidth || alpha <= 0) return;
        const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
        const drawWidth = image.naturalWidth * scale;
        const drawHeight = image.naturalHeight * scale;
        context.globalAlpha = alpha;
        context.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
      };
      draw(lower, 1 - blend);
      if (upper !== lower) draw(upper, blend);
      context.globalAlpha = 1;
    };

    const animate = () => {
      if (reducedMotion.matches) {
        currentFrame = targetFrame;
      } else {
        currentFrame += (targetFrame - currentFrame) * 0.13;
        if (Math.abs(targetFrame - currentFrame) < 0.12) currentFrame = targetFrame;
      }
      drawFrame();
      if (currentFrame !== targetFrame) {
        animationId = window.requestAnimationFrame(animate);
      } else {
        animationId = 0;
      }
    };

    const requestDraw = () => {
      if (!animationId) animationId = window.requestAnimationFrame(animate);
    };

    const updateFromScroll = () => {
      const bounds = section.getBoundingClientRect();
      const scrollDistance = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -bounds.top / scrollDistance));
      targetFrame = progress * (FRAME_COUNT - 1);
      const nextCard = Math.min(concerns.length - 1, Math.floor(progress * concerns.length));
      setActiveCard((current) => current === nextCard ? current : nextCard);
      if (reducedMotion.matches) currentFrame = targetFrame;
      requestDraw();
    };

    const onMotionPreferenceChange = () => {
      if (reducedMotion.matches) {
        currentFrame = targetFrame;
        window.cancelAnimationFrame(animationId);
        animationId = 0;
        drawFrame();
      }
    };

    frames.forEach((frame) => frame.addEventListener("load", drawFrame));
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll);
    reducedMotion.addEventListener("change", onMotionPreferenceChange);
    resizeCanvas();
    updateFromScroll();

    return () => {
      window.cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
      reducedMotion.removeEventListener("change", onMotionPreferenceChange);
      frames.forEach((frame) => frame.removeEventListener("load", drawFrame));
    };
  }, []);

  return (
    <section className="reality-scroll" ref={sectionRef} aria-labelledby="reality-title">
      <div className="reality-stage">
        <canvas
          className="reality-canvas"
          ref={canvasRef}
          role="img"
          aria-label="A 48-frame illustration sequence shows trading decisions moving from scattered and confusing toward a clear, structured options process as you scroll."
        />
        <div className="reality-content">
          <header className="reality-heading">
            <span className="section-eyebrow"><span /> REALITY OF TRADING</span>
            <h2 id="reality-title">The Problem Isn&apos;t Always the Market.<br /><em className="content-highlight content-highlight--mint content-highlight--gradient">Sometimes It&apos;s the Way We Approach It.</em></h2>
            <p>Most working professionals struggle in options not due to lack of intelligence, but due to fragmented information and emotional execution.</p>
          </header>
          <div className="reality-cards">
            {concerns.map((concern, index) => (
              <article className={`reality-card${activeCard === index ? " is-active" : ""}`} key={concern.quote}>
                <span className="card-number">0{index + 1}</span>
                <h3>&ldquo;{concern.quote}&rdquo;</h3>
                <p>{concern.description}</p>
                <div className="card-solution"><span aria-hidden="true">↗</span><strong>Solution:</strong> {concern.solution}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
