import { Link } from "react-router-dom";
import { site, pages } from "../data/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="px-4 pt-8 pb-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="lg lg-sheen rounded-2xl p-6 sm:p-9">
          <div className="grid gap-8 sm:grid-cols-[1.1fr_0.9fr_0.9fr]">
            <div>
              <Link to="/" className="inline-block no-underline">
                <Logo size={132} rounded="rounded-xl" />
              </Link>
              <p className="mt-4 mb-0 font-mono text-[0.56rem] tracking-[0.26em] text-mut uppercase">
                Rasoi · {site.kicker}
              </p>
              <p className="font-bn mt-2 mb-0 text-mut">
                আদি বাঙালি স্বাদ · {site.est}
              </p>
            </div>

            <nav className="flex flex-col gap-1.5">
              <p className="eyebrow mb-1.5">Pages</p>
              {pages.map((p) => (
                <Link
                  key={p.to}
                  to={p.to}
                  className="text-[0.92rem] text-mut no-underline transition-colors hover:text-accent"
                >
                  {p.en}
                </Link>
              ))}
            </nav>

            <div className="text-[0.92rem]">
              <p className="eyebrow mb-2.5">Find us</p>
              <p className="m-0">{site.place}</p>
              <p className="m-0 text-mut">
                {site.hours.restaurant}
                <br />
                Rooftop {site.hours.cafe}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {site.phones.slice(0, 2).map((p) => (
                  <a
                    key={p.tel}
                    href={`tel:${p.tel}`}
                    className="lg lg-press chip no-underline"
                  >
                    {p.label}
                  </a>
                ))}
              </div>
              <a
                href={site.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block font-mono text-[0.62rem] tracking-[0.16em] text-accent uppercase no-underline hover:text-ink"
              >
                Open in maps →
              </a>
            </div>
          </div>

          <hr className="rule my-7" />

          <p className="m-0 font-mono text-[0.6rem] leading-relaxed tracking-[0.1em] text-mut">
            Demo site. Menu items, prices and opening hours are placeholders —
            send the real ones and they go straight in.
          </p>
        </div>
      </div>
    </footer>
  );
}
