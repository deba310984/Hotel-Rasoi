import { useState } from "react";
import Slideshow from "./Slideshow";
import { Plate } from "./Section";

const spanClass = { wide: "sm:col-span-2", tall: "", sq: "", full: "sm:col-span-3" };
const ratioFor = {
  wide: "aspect-[16/10]",
  tall: "aspect-[3/4]",
  sq: "aspect-square",
  full: "aspect-[16/10] sm:aspect-[21/9]",
};

/** A set of photographs, viewable as a contact sheet or one at a time. */
export default function Gallery({ shots, label = "Photographs" }) {
  const [view, setView] = useState("grid");

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="eyebrow m-0">{label}</p>

        <div className="lg inline-flex rounded-full p-1" role="group" aria-label="How to view the photographs">
          {[
            ["grid", "Grid"],
            ["slideshow", "Slideshow"],
          ].map(([key, text]) => (
            <button
              key={key}
              type="button"
              onClick={() => setView(key)}
              aria-pressed={view === key}
              className="rounded-full px-3.5 py-1.5 font-mono text-[0.6rem] tracking-[0.16em] uppercase transition-colors duration-300"
              style={{
                background: view === key ? "var(--accent)" : "transparent",
                color: view === key ? "var(--paper)" : "var(--mut)",
              }}
            >
              {text}
            </button>
          ))}
        </div>
      </div>

      {view === "slideshow" ? (
        <Slideshow slides={shots} ratio="aspect-[4/5] sm:aspect-[16/10] lg:aspect-[2/1]" />
      ) : (
        <div className="grid items-start gap-4 sm:grid-cols-3 sm:gap-5">
          {shots.map((s) => (
            <Plate
              key={s.src}
              src={s.src}
              alt={s.alt}
              cap={s.cap}
              className={spanClass[s.span] ?? ""}
              ratio={ratioFor[s.span] ?? "aspect-[4/3]"}
            />
          ))}
        </div>
      )}
    </div>
  );
}
