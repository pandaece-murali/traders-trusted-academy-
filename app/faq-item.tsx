"use client";

import { useState, type FocusEvent } from "react";

export default function FAQItem({ question, answer, number }: { question: string; answer: string; number: string }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const open = hovered || focused || pinnedOpen;
  const answerId = `faq-answer-${number}`;

  const blurItem = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
  };

  return (
    <article
      className={`faq-item${open ? " is-open" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={blurItem}
    >
      <button
        className="faq-toggle"
        type="button"
        aria-expanded={open}
        aria-controls={answerId}
        onClick={() => {
          setPinnedOpen((value) => !value);
          setHovered(false);
          setFocused(false);
        }}
      >
        <span className="faq-number">{number}</span>
        <span className="faq-question">{question}</span>
        <span className="faq-icon" aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      <div className="faq-answer" id={answerId} aria-hidden={!open}>
        <div className="faq-answer-inner"><p>{answer}</p></div>
      </div>
    </article>
  );
}
