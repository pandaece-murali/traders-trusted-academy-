"use client";

import { useState } from "react";

type LearningVideoEmbedProps = {
  id: string;
  title: string;
};

export default function LearningVideoEmbed({ id, title }: LearningVideoEmbedProps) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        id={`youtube-video-${id}`}
        className="youtube-video-embed"
        data-exclusive-youtube="true"
        src={`https://www.youtube.com/embed/${id}?rel=0&controls=1&playsinline=1&enablejsapi=1&autoplay=1`}
        title={title}
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-presentation"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  return (
    <button
      className="learning-video-preview"
      type="button"
      aria-label={`Play ${title}`}
      onClick={() => setPlaying(true)}
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        loading="lazy"
      />
      <span className="learning-video-play" aria-hidden="true"><i /></span>
    </button>
  );
}
