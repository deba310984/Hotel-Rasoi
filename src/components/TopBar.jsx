import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { site, pages } from "../data/site";
import Logo from "./Logo";
import LightSwitch from "./LightSwitch";

export default function TopBar({ open, onToggle, isNight, onFlip }) {
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`lg lg-sheen pointer-events-auto mx-auto flex h-14 max-w-6xl items-center gap-3 rounded-2xl px-2.5 transition-all duration-500 sm:h-16 sm:px-4 ${
          lifted ? "lg-strong" : ""
        }`}
      >
        <Link
          to="/"
          className="flex items-center gap-2.5 pl-1 no-underline"
          aria-label="Rasoi, home"
        >
          <Logo size={40} rounded="rounded-lg" />
          <span className="hidden leading-tight sm:block">
            <span className="font-bn block text-[1.05rem] leading-none text-ink">
              {site.nameBn}
            </span>
            <span className="font-mono text-[0.5rem] tracking-[0.28em] text-mut uppercase">
              Jhorna
            </span>
          </span>
        </Link>

        {/* the pages are also reachable without opening the menu on wide screens */}
        <nav className="ml-auto hidden items-center gap-6 lg:flex">
          {pages.map((p) => (
            <NavLink
              key={p.to}
              to={p.to}
              className={({ isActive }) =>
                `relative py-1 text-[0.82rem] font-medium no-underline transition-colors ${
                  isActive ? "text-accent" : "text-ink/80 hover:text-accent"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {p.en}
                  <span
                    className="absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-500"
                    style={{ width: isActive ? "100%" : 0 }}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2.5 lg:ml-6">
          <LightSwitch isNight={isNight} onFlip={onFlip} />

          <a
            href={`tel:${site.phones[0].tel}`}
            className="lg lg-press lg-brass hidden rounded-full px-3.5 py-2 font-mono text-[0.7rem] tracking-[0.1em] whitespace-nowrap no-underline sm:block"
          >
            {site.phones[0].label}
          </a>

          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls="rasoi-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="lg lg-press relative grid h-11 w-11 shrink-0 place-items-center rounded-xl"
          >
            <span className="relative block h-[14px] w-[22px]">
              <span
                className="absolute top-0 left-0 h-px w-full bg-ink transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: open ? "translateY(7px) rotate(45deg)" : "none" }}
              />
              <span
                className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-accent transition-all duration-300"
                style={{
                  opacity: open ? 0 : 1,
                  transform: open
                    ? "translateY(-50%) scaleX(0.2)"
                    : "translateY(-50%)",
                }}
              />
              <span
                className="absolute bottom-0 left-0 h-px bg-ink transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  width: open ? "100%" : "60%",
                  transform: open ? "translateY(-7px) rotate(-45deg)" : "none",
                }}
              />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
