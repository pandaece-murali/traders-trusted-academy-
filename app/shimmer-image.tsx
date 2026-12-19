"use client";

import { useEffect, useRef, useState } from "react";

type ShimmerImageProps = {
  src: string;
  alt: string;
};

export default function ShimmerImage({ src, alt }: ShimmerImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete) setLoaded(true);
  }, [src]);

  return (
    <span className={`shimmer-image${loaded ? " is-loaded" : ""}`}>
      <img
        src={src}
        alt={alt}
        ref={imageRef}
        loading="eager"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </span>
  );
}
