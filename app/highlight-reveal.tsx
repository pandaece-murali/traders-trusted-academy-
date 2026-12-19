"use client";

import { useEffect } from "react";

export default function HighlightReveal() {
  useEffect(() => {
    const highlights = Array.from(document.querySelectorAll<HTMLElement>(".content-highlight"));
    const groups = new Map<Element, HTMLElement[]>();

    highlights.forEach((highlight) => {
      const group = highlight.closest("h1, h2, h3, p, blockquote") ?? highlight.parentElement;
      if (!group) return;
      const items = groups.get(group) ?? [];
      items.push(highlight);
      groups.set(group, items);
    });

    groups.forEach((items) => {
      items.forEach((item, index) => item.style.setProperty("--marker-delay", `${index * 240}ms`));
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-marked");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.15 });

    highlights.forEach((highlight) => observer.observe(highlight));
    return () => observer.disconnect();
  }, []);

  return null;
}
