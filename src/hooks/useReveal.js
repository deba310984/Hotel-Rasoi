import { useEffect, useRef } from "react";

/**
 * Adds `.in` to the element (and to any `[data-reveal]` children, staggered)
 * the first time it scrolls into view.
 */
export function useReveal({ threshold = 0.06, stagger = 90 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      el.classList.add("in");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          const kids = entry.target.querySelectorAll("[data-reveal]");
          kids.forEach((kid, i) => {
            kid.style.transitionDelay = `${i * stagger}ms`;
            kid.classList.add("in");
          });
          io.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold, stagger]);

  return ref;
}
