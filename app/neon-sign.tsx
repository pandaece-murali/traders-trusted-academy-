"use client";

import { useEffect, useState } from "react";

export default function NeonSign() {
  const [flicker, setFlicker] = useState(false);
  const [brokenLetter, setBrokenLetter] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let flickerTimer: ReturnType<typeof setTimeout> | null = null;
    let brokenTimer: ReturnType<typeof setTimeout> | null = null;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scheduleFlicker = () => {
      flickerTimer = setTimeout(() => {
        if (cancelled) return;
        setFlicker(true);
        flickerTimer = setTimeout(() => {
          if (cancelled) return;
          setFlicker(false);
          if (Math.random() > 0.55) {
            flickerTimer = setTimeout(() => {
              if (cancelled) return;
              setFlicker(true);
              flickerTimer = setTimeout(() => {
                if (cancelled) return;
                setFlicker(false);
                scheduleFlicker();
              }, 90);
            }, 480 + Math.random() * 380);
          } else {
            scheduleFlicker();
          }
        }, 80 + Math.random() * 40);
      }, 1600 + Math.random() * 4400);
    };
    const scheduleBrokenLetter = () => {
      brokenTimer = setTimeout(() => {
        if (cancelled) return;
        setBrokenLetter(true);
        brokenTimer = setTimeout(() => {
          if (cancelled) return;
          setBrokenLetter(false);
          scheduleBrokenLetter();
        }, 220 + Math.random() * 260);
      }, 4200 + Math.random() * 6500);
    };

    scheduleFlicker();
    scheduleBrokenLetter();
    return () => {
      cancelled = true;
      if (flickerTimer) clearTimeout(flickerTimer);
      if (brokenTimer) clearTimeout(brokenTimer);
    };
  }, []);

  return (
    <span className="neon-sign" data-text="OPEN" aria-label="Open">
      <span className="neon-lit" data-flicker={flicker ? "off" : "on"} aria-hidden="true">
        <span>O</span><span>P</span><span className="neon-broken" data-broken={brokenLetter ? "off" : "on"}>E</span><span>N</span>
      </span>
    </span>
  );
}
