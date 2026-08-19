import { useEffect, useRef, useState } from "react";

/**
 * Vanta FOG on a fixed canvas behind everything, kept slow and low-contrast
 * so it reads as atmosphere rather than a screensaver.
 *
 * three and the vanta effect are both loaded lazily so they never sit in
 * the critical path, and the whole thing is skipped for reduced-motion
 * visitors (the CSS gradient underneath is the fallback).
 */

const PALETTE = {
  // Embers under the clay pot: roasted dark ground, ochre and brick above it.
  night: {
    highlightColor: 0xd9822f,
    midtoneColor: 0x6d2617,
    lowlightColor: 0x2b100c,
    baseColor: 0x180a08,
    blurFactor: 0.72,
    speed: 0.5,
    zoom: 0.6,
  },
  // The same inks on paper, washed right out.
  day: {
    highlightColor: 0xf3e8d2,
    midtoneColor: 0xe6cfa8,
    lowlightColor: 0xc98c4a,
    baseColor: 0xf7f1e4,
    blurFactor: 0.66,
    speed: 0.42,
    zoom: 0.55,
  },
};

/**
 * The dist build is UMD, so depending on the bundler the effect turns up as
 * the module, as .default, or as .default.default. It also registers itself
 * on window.VANTA as a side effect. Check all four rather than guessing.
 */
function resolveEffect(mod) {
  const candidates = [
    mod,
    mod?.default,
    mod?.default?.default,
    globalThis.VANTA?.FOG,
  ];
  return candidates.find((c) => typeof c === "function") ?? null;
}

export default function VantaBackground({ theme = "night" }) {
  const hostRef = useRef(null);
  const effectRef = useRef(null);
  const themeRef = useRef(theme);
  const [ready, setReady] = useState(false);

  themeRef.current = theme;

  // create once
  useEffect(() => {
    let cancelled = false;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    (async () => {
      try {
        const [THREE, mod] = await Promise.all([
          import("three"),
          import("vanta/dist/vanta.fog.min"),
        ]);
        if (cancelled || !hostRef.current) return;

        const FOG = resolveEffect(mod);
        if (!FOG) throw new Error("Could not resolve the Vanta FOG effect");

        effectRef.current = FOG({
          el: hostRef.current,
          THREE,
          mouseControls: true,
          touchControls: false,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          ...PALETTE[themeRef.current],
        });
        setReady(true);
      } catch (err) {
        // No WebGL, blocked script, whatever — the gradient stays.
        console.warn("Vanta background unavailable:", err);
      }
    })();

    return () => {
      cancelled = true;
      effectRef.current?.destroy?.();
      effectRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Recolour on theme flip. Vanta's setOptions does not push new values into
  // the shader on its own, so we tween the palette and call updateUniforms
  // each frame — which is what makes the lights look like they come on.
  useEffect(() => {
    const fx = effectRef.current;
    if (!ready || !fx) return;

    const from = { ...fx.options };
    const to = PALETTE[theme];
    const start = performance.now();
    const DURATION = 750;
    let raf = 0;

    const mixColor = (a, b, t) => {
      const ch = (shift) => {
        const av = (a >> shift) & 255;
        const bv = (b >> shift) & 255;
        return Math.round(av + (bv - av) * t) << shift;
      };
      return ch(16) | ch(8) | ch(0);
    };

    const step = (now) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = {};
      for (const key of Object.keys(to)) {
        const a = from[key] ?? to[key];
        next[key] = key.toLowerCase().includes("color")
          ? mixColor(a, to[key], eased)
          : a + (to[key] - a) * eased;
      }
      fx.setOptions(next);
      fx.updateUniforms?.();
      if (t < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [theme, ready]);

  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      {/* painted fallback + colour floor under the canvas */}
      <div
        className="absolute inset-0 transition-[background] duration-700"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, var(--bg-2) 0%, var(--bg) 62%)",
        }}
      />
      <div ref={hostRef} className="absolute inset-0" />
      {/* keeps text legible over the busiest part of the fog */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in oklab, var(--bg) 55%, transparent), transparent 30%, color-mix(in oklab, var(--bg) 45%, transparent))",
        }}
      />
    </div>
  );
}
