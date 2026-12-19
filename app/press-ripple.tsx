"use client";

import { useEffect } from "react";

const controlSelector = [
  ".button",
  ".header-cta",
  ".next-step-actions a",
  ".download-button",
  ".bottom-pin-inner a",
  ".orientation-link",
  ".footer-whatsapp",
  ".lead-submit",
].join(", ");

type YouTubePlayerInstance = { pauseVideo: () => void };
type YouTubePlayerEntry = {
  iframe: HTMLIFrameElement;
  player: YouTubePlayerInstance | null;
  isReady: boolean;
};
type YouTubeIframeApi = {
  PlayerState: { PLAYING: number };
  Player: new (
    elementId: string,
    options: {
      events: {
        onReady: (event: { target: YouTubePlayerInstance }) => void;
        onStateChange: (event: { target: YouTubePlayerInstance; data: number }) => void;
      };
    },
  ) => YouTubePlayerInstance;
};
type YouTubeWindow = Window & {
  YT?: YouTubeIframeApi;
  onYouTubeIframeAPIReady?: () => void;
};

const youtubePlayers = new Set<YouTubePlayerEntry>();
const initializedYouTubeFrames = new WeakSet<HTMLIFrameElement>();
let activeYouTubePlayer: YouTubePlayerEntry | null = null;
let youtubeApiReadyHookInstalled = false;

function initializeYouTubePlayers() {
  const youtubeWindow = window as YouTubeWindow;
  const youtube = youtubeWindow.YT;
  if (!youtube) return;

  document.querySelectorAll<HTMLIFrameElement>("iframe[data-exclusive-youtube='true']").forEach((iframe) => {
    if (initializedYouTubeFrames.has(iframe)) return;
    if (!iframe.id) iframe.id = `youtube-video-${Math.random().toString(36).slice(2)}`;
    initializedYouTubeFrames.add(iframe);

    const entry: YouTubePlayerEntry = { iframe, player: null, isReady: false };
    youtubePlayers.add(entry);

    try {
      entry.player = new youtube.Player(iframe.id, {
        events: {
          onReady: (event) => {
            entry.player = event.target;
            entry.isReady = true;
            if (activeYouTubePlayer && activeYouTubePlayer !== entry && activeYouTubePlayer.iframe.isConnected) {
              event.target.pauseVideo();
            }
          },
          onStateChange: (event) => {
            if (event.data !== youtube.PlayerState.PLAYING) return;
            activeYouTubePlayer = entry;
            youtubePlayers.forEach((otherPlayer) => {
              if (otherPlayer !== entry && otherPlayer.iframe.isConnected && otherPlayer.isReady) {
                otherPlayer.player?.pauseVideo();
              }
            });
          },
        },
      });
    } catch {
      youtubePlayers.delete(entry);
      initializedYouTubeFrames.delete(iframe);
    }
  });

  youtubePlayers.forEach((entry) => {
    if (!entry.iframe.isConnected) youtubePlayers.delete(entry);
  });
}

function connectExclusiveYouTubePlayers() {
  const youtubeWindow = window as YouTubeWindow;
  if (youtubeWindow.YT) {
    initializeYouTubePlayers();
    return;
  }

  if (!youtubeApiReadyHookInstalled) {
    const previousReadyHandler = youtubeWindow.onYouTubeIframeAPIReady;
    youtubeWindow.onYouTubeIframeAPIReady = () => {
      previousReadyHandler?.();
      initializeYouTubePlayers();
    };
    youtubeApiReadyHookInstalled = true;
  }

  if (!document.getElementById("youtube-iframe-api")) {
    const script = document.createElement("script");
    script.id = "youtube-iframe-api";
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    document.head.append(script);
  }
}

export default function PressRipple() {
  useEffect(() => {
    connectExclusiveYouTubePlayers();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const activeRipples = new Map<HTMLElement, { element: HTMLSpanElement; timeout: number }>();

    const addRipple = (control: HTMLElement, x: number, y: number) => {
      const activeRipple = activeRipples.get(control);
      if (activeRipple) {
        window.clearTimeout(activeRipple.timeout);
        activeRipple.element.remove();
        activeRipples.delete(control);
      }
      control.classList.add("cta-ripple-host");

      const ripple = document.createElement("span");
      ripple.className = `cta-ripple${reducedMotion.matches ? " cta-ripple--reduced" : ""}`;
      if (!reducedMotion.matches) {
        const bounds = control.getBoundingClientRect();
        const localX = x - bounds.left;
        const localY = y - bounds.top;
        const farthestX = Math.max(localX, bounds.width - localX);
        const farthestY = Math.max(localY, bounds.height - localY);
        const diameter = Math.hypot(farthestX, farthestY) * 2;
        ripple.style.width = `${diameter}px`;
        ripple.style.height = `${diameter}px`;
        ripple.style.left = `${localX - diameter / 2}px`;
        ripple.style.top = `${localY - diameter / 2}px`;
      }

      control.append(ripple);
      const removeRipple = () => {
        const current = activeRipples.get(control);
        if (current?.element !== ripple) return;
        window.clearTimeout(current.timeout);
        activeRipples.delete(control);
        ripple.remove();
        control.classList.remove("cta-ripple-host");
      };
      const timeout = window.setTimeout(removeRipple, reducedMotion.matches ? 500 : 800);
      activeRipples.set(control, { element: ripple, timeout });
      ripple.addEventListener("animationend", removeRipple, { once: true });
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>(controlSelector) : null;
      if (!target || target.matches(":disabled, [aria-disabled='true']")) return;
      addRipple(target, event.clientX, event.clientY);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || (event.key !== "Enter" && event.key !== " ")) return;
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>(controlSelector) : null;
      if (!target || target.matches(":disabled, [aria-disabled='true']")) return;
      const bounds = target.getBoundingClientRect();
      addRipple(target, bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown, true);
      activeRipples.forEach(({ element, timeout }, control) => {
        window.clearTimeout(timeout);
        element.remove();
        control.classList.remove("cta-ripple-host");
      });
      activeRipples.clear();
    };
  }, []);

  return null;
}
