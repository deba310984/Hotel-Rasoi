import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { pages, site } from "../data/site";

export default function MenuOverlay({ open, onClose }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    panelRef.current?.querySelector("a")?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      id="rasoi-menu"
      className={`stage fixed inset-0 z-40 transition-[opacity,visibility] duration-500 ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
      aria-hidden={!open}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 w-full cursor-default border-0 backdrop-blur-xl"
        style={{ background: "color-mix(in oklab, var(--bg) 72%, transparent)" }}
      />

      <div
        ref={panelRef}
        className="lg lg-strong lg-sheen d3 absolute inset-x-2 top-[4.75rem] bottom-2 overflow-y-auto rounded-2xl px-5 pt-7 pb-8 sm:inset-x-4 sm:bottom-4 sm:px-10"
        style={{
          transform: open ? "none" : "translate3d(0, -14px, -120px) rotateX(9deg)",
          transition: "transform 700ms cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <p className="eyebrow mb-6">Pages</p>

        <nav className="flex flex-col">
          {pages.map((p, i) => (
            <NavLink
              key={p.to}
              to={p.to}
              onClick={onClose}
              className="group flex items-baseline justify-between gap-4 border-t py-4 no-underline"
              style={{
                borderColor: "var(--line)",
                opacity: open ? 1 : 0,
                transform: open ? "none" : "translate3d(0,22px,-50px)",
                transition: `opacity 600ms ${110 + i * 65}ms, transform 700ms cubic-bezier(0.22,1,0.36,1) ${110 + i * 65}ms`,
              }}
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-baseline gap-3.5">
                    <span className="font-mono text-[0.6rem] text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-display text-[2rem] leading-none transition-colors sm:text-[3rem] ${
                        isActive ? "text-accent" : "group-hover:text-accent"
                      }`}
                    >
                      {p.en}
                    </span>
                  </span>
                  <span className="font-bn text-lg text-mut sm:text-2xl">
                    {p.bn}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div
          className="mt-8 grid gap-3 sm:grid-cols-2"
          style={{
            opacity: open ? 1 : 0,
            transition: `opacity 700ms ${110 + pages.length * 65}ms`,
          }}
        >
          <div className="lg rounded-xl p-4">
            <p className="eyebrow mb-2.5">Call the counter</p>
            <div className="flex flex-wrap gap-2">
              {site.phones.map((p) => (
                <a
                  key={p.tel}
                  href={`tel:${p.tel}`}
                  className="lg lg-press chip no-underline"
                >
                  {p.label}
                </a>
              ))}
            </div>
          </div>
          <div className="lg rounded-xl p-4">
            <p className="eyebrow mb-2.5">Open</p>
            <p className="m-0 text-sm">
              Kitchen {site.hours.restaurant.replace(", every day", "")}
              <br />
              <span className="text-mut">Rooftop {site.hours.cafe}</span>
            </p>
          </div>
        </div>

        <div className="fringe mt-7" aria-hidden="true" />
      </div>
    </div>
  );
}
