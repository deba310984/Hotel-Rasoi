import { useEffect, useRef } from "react";

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Pointer-driven 3D tilt on desktop. On touch devices the element instead
 * tilts with its own scroll position, so phones still get real depth.
 */
export function useTilt3D({ max = 9, scale = 1.015, scrollTilt = 5 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let frame = 0;

    const apply = (t) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = t;
      });
    };

    if (fine) {
      const onMove = (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
        el.style.setProperty("--my", `${(py + 0.5) * 100}%`);
        apply(
          `rotateY(${px * max}deg) rotateX(${-py * max}deg) scale(${scale})`
        );
      };
      const onLeave = () => apply("");

      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      return () => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        cancelAnimationFrame(frame);
      };
    }

    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const mid = r.top + r.height / 2;
      const p = (mid - window.innerHeight / 2) / window.innerHeight; // -1 .. 1
      apply(`rotateX(${Math.max(-1, Math.min(1, p)) * scrollTilt}deg)`);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [max, scale, scrollTilt]);

  return ref;
}
