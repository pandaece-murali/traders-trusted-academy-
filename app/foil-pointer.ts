import type { PointerEventHandler } from "react";

type FoilPointerProps = {
  onPointerMove: PointerEventHandler<HTMLElement>;
  onPointerLeave: PointerEventHandler<HTMLElement>;
  onPointerUp: PointerEventHandler<HTMLElement>;
  onPointerCancel: PointerEventHandler<HTMLElement>;
};

function resetFoil(element: HTMLElement) {
  element.dataset.foilActive = "false";
  element.style.setProperty("--foil-x", "50%");
  element.style.setProperty("--foil-y", "50%");
  element.style.setProperty("--foil-tilt-x", "0deg");
  element.style.setProperty("--foil-tilt-y", "0deg");
}

export function getFoilPointerProps(): FoilPointerProps {
  const onPointerMove: PointerEventHandler<HTMLElement> = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
    element.dataset.foilActive = "true";
    element.style.setProperty("--foil-x", `${x * 100}%`);
    element.style.setProperty("--foil-y", `${y * 100}%`);
    element.style.setProperty("--foil-tilt-y", `${(x - 0.5) * 8}deg`);
    element.style.setProperty("--foil-tilt-x", `${(0.5 - y) * 8}deg`);
  };
  const onPointerLeave: PointerEventHandler<HTMLElement> = (event) => resetFoil(event.currentTarget);
  const onPointerUp: PointerEventHandler<HTMLElement> = (event) => resetFoil(event.currentTarget);
  const onPointerCancel: PointerEventHandler<HTMLElement> = (event) => resetFoil(event.currentTarget);
  return { onPointerMove, onPointerLeave, onPointerUp, onPointerCancel };
}
