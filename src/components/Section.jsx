import { Link } from "react-router-dom";
import { useReveal } from "../hooks/useReveal";

/** Standard page container. Every page opens with PageHeader, then Blocks. */
export function Block({ children, className = "" }) {
  const ref = useReveal();
  return (
    <section ref={ref} className={`stage relative px-4 py-12 sm:px-6 sm:py-16 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function PageHeader({ index, en, bn, title, lede, cover, coverAlt }) {
  return (
    <header className="relative px-4 pt-28 pb-4 sm:px-6 sm:pt-36">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-3.5">
          <span className="font-mono text-[0.66rem] text-accent">{index}</span>
          <p className="eyebrow m-0">{en}</p>
          <span className="font-bn ml-auto text-lg text-mut">{bn}</span>
        </div>

        <hr className="rule mt-3 mb-7" />

        <h1 className="warm max-w-[18ch] text-[2.4rem] sm:text-[3.6rem] lg:text-[4.6rem]">
          {title}
        </h1>

        {lede && (
          <p className="mt-5 max-w-[54ch] text-[1.02rem] text-mut sm:text-[1.1rem]">
            {lede}
          </p>
        )}

        {cover && (
          <figure className="lg lg-sheen mt-9 overflow-hidden rounded-2xl p-1.5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:aspect-[16/9] lg:aspect-[21/9]">
              <img src={cover} alt={coverAlt} className="h-full w-full object-cover" />
            </div>
          </figure>
        )}
      </div>
    </header>
  );
}

/** A photo in a glass frame with a caption strip. */
export function Plate({ src, alt, cap, className = "", ratio = "aspect-[4/3]" }) {
  return (
    <figure
      data-reveal
      className={`lg lg-sheen reveal group m-0 overflow-hidden rounded-2xl p-1.5 ${className}`}
    >
      <div className={`relative overflow-hidden rounded-xl ${ratio}`}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
        <figcaption
          className="absolute inset-x-0 bottom-0 p-3 pt-10 font-mono text-[0.58rem] tracking-[0.14em] text-white/90 uppercase"
          style={{ background: "linear-gradient(transparent, rgb(6 9 18 / 0.82))" }}
        >
          {cap}
        </figcaption>
      </div>
    </figure>
  );
}

/** Label / value rows. */
export function Lines({ items }) {
  return (
    <ul className="m-0 list-none p-0">
      {items.map(([label, value]) => (
        <li
          key={label}
          className="flex flex-col gap-0.5 border-t py-3.5 sm:flex-row sm:gap-6"
          style={{ borderColor: "var(--line)" }}
        >
          <span className="min-w-[96px] pt-0.5 font-mono text-[0.62rem] tracking-[0.16em] text-accent uppercase">
            {label}
          </span>
          <span className="text-[0.96rem]">{value}</span>
        </li>
      ))}
    </ul>
  );
}

/** Foot of every page: the next stop on the tour. */
export function NextPage({ next }) {
  return (
    <div className="px-4 pb-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Link
          to={next.to}
          className="lg lg-press lg-brass lg-sheen group flex items-center justify-between gap-5 rounded-2xl px-5 py-6 no-underline sm:px-8 sm:py-8"
        >
          <span>
            <span className="eyebrow">Next</span>
            <span className="font-display mt-1.5 block text-[1.7rem] leading-none transition-colors group-hover:text-accent sm:text-[2.4rem]">
              {next.en}
            </span>
          </span>
          <span className="font-bn shrink-0 text-lg text-mut sm:text-2xl">
            {next.bn}
          </span>
        </Link>
      </div>
    </div>
  );
}
