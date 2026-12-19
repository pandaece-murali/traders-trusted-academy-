"use client";

import { useEffect } from "react";

const iconSelector = ".benefit-icon, .tag-icon, .module-icon, .learning-check, .principle-icon, .download-mark, .notice-mark, .risk-icon";

export default function IconEntrance() {
  useEffect(() => {
    const icons = document.querySelectorAll<HTMLElement>(iconSelector);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-rotated-in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.3, rootMargin: "0px 0px -8% 0px" });

    icons.forEach((icon) => observer.observe(icon));
    return () => observer.disconnect();
  }, []);

  return null;
}
