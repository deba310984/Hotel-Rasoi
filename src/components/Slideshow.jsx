import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Crossfading slideshow. Advances on its own, stops the moment you touch it
 * or hover it, and stops entirely when it scrolls out of view so it is not
 * burning frames off-screen. Swipeable, and arrow keys work when focused.
 */
export default function Slideshow({
  slides,
  ratio = "aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9]",
  interval = 5600,
  className = "",
}) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const hostRef = useRef(null);
  const dragX = useRef(null);

  const n = slides.length;
  const go = useCallback((next) => setI(((next % n) + n) % n), [n]);

  // don't run the timer while off-screen or while the visitor is looking closely
  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(i + 1), interval);
    return () => clearTimeout(t);
  }, [i, paused, visible, interval, n, go]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") go(i + 1);
    if (e.key === "ArrowLeft") go(i - 1);
  };

  return (
    <div
      ref={hostRef}
      className={`lg lg-sheen relative overflow-hidden rounded-2xl p-1.5 ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Photographs of Rasoi"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={(e) => {
          dragX.current = e.clientX;
          setPaused(true);
        }}
        onPointerUp={(e) => {
          if (dragX.current === null) return;
          const dx = e.clientX - dragX.current;
          if (Math.abs(dx) > 45) go(i + (dx < 0 ? 1 : -1));
          dragX.current = null;
          setPaused(false);
        }}
        className={`relative touch-pan-y overflow-hidden rounded-xl ${ratio}`}
      >
        {slides.map((s, k) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            loading={k === 0 ? "eager" : "lazy"}
            aria-hidden={k !== i}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ opacity: k === i ? 1 : 0 }}
          />
        ))}

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 pt-16 sm:p-5 sm:pt-20"
          style={{ background: "linear-gradient(transparent, rgb(14 6 4 / 0.85))" }}
        >
          <p className="m-0 max-w-[30ch] font-mono text-[0.6rem] leading-relaxed tracking-[0.14em] text-white/90 uppercase">
            {slides[i].cap}
          </p>
          <p className="m-0 shrink-0 font-mono text-[0.6rem] tracking-[0.14em] text-white/60">
            {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </p>
        </div>
      </div>

      {/* controls */}
      <div className="absolute inset-y-0 left-0 flex items-center pl-3 sm:pl-4">
        <button
          type="button"
          onClick={() => go(i - 1)}
          aria-label="Previous photograph"
          className="lg lg-press grid h-10 w-10 place-items-center rounded-full text-white"
        >
          <span aria-hidden="true">‹</span>
        </button>
      </div>
      <div className="absolute inset-y-0 right-0 flex items-center pr-3 sm:pr-4">
        <button
          type="button"
          onClick={() => go(i + 1)}
          aria-label="Next photograph"
          className="lg lg-press grid h-10 w-10 place-items-center rounded-full text-white"
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>

      <div className="absolute inset-x-0 top-0 flex justify-center gap-1.5 p-4">
        {slides.map((s, k) => (
          <button
            key={s.src}
            type="button"
            onClick={() => go(k)}
            aria-label={`Go to photograph ${k + 1}`}
            aria-current={k === i}
            className="h-1 rounded-full transition-all duration-500"
            style={{
              width: k === i ? 26 : 10,
              background: k === i ? "var(--accent)" : "rgb(255 255 255 / 0.45)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
