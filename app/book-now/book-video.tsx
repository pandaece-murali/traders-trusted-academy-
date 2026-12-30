"use client";

import Image from "next/image";
import { useState } from "react";

export default function BookVideo() {
  const [videoPlaying, setVideoPlaying] = useState(false);

  const handlePlay = () => {
    setVideoPlaying(true);
    const wrap = document.getElementById("book-video-player");
    wrap?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="book-video-section">
      <button
        type="button"
        className="book-watch-cta"
        onClick={handlePlay}
        aria-label="Watch This Video Before Filling Out the Form"
      >
        <span className="book-watch-cta-icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <span className="book-watch-cta-text">
          Watch This Video Before Filling Out the Form
        </span>
      </button>

      <div className="book-video-wrap" id="book-video-player">
        <div className="book-video-frame">
          {videoPlaying ? (
            <iframe
              className="book-video-iframe"
              src="https://www.youtube.com/embed/v_OQFCM7O88?autoplay=1&rel=0"
              title="Rule-Based Tested Option Hedging System Walkthrough"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className="book-video-poster"
              onClick={handlePlay}
              aria-label="Play Rule-Based Option Hedging walkthrough video"
            >
              <Image
                src="/instructor.png"
                alt="Bharat Sharma teaching options hedging and risk management"
                fill
                priority
                sizes="(max-width: 760px) 94vw, 760px"
                className="book-video-img"
              />
              <div className="book-video-overlay">
                <span className="book-play-btn" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <span className="book-video-label">Watch: Rule-Based Option Hedging Walkthrough</span>
              </div>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
