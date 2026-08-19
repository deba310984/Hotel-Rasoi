import { Link } from "react-router-dom";
import { site, pages, showcase, img } from "../data/site";
import Logo from "../components/Logo";
import Slideshow from "../components/Slideshow";
import Ticker from "../components/Ticker";
import { Block } from "../components/Section";
import { useTilt3D } from "../hooks/useTilt3D";
import { useReveal } from "../hooks/useReveal";

function PageCard({ page, n }) {
  const tilt = useTilt3D({ max: 5, scale: 1.01, scrollTilt: 3 });
  return (
    <div className="stage-near reveal" data-reveal>
      <Link
        ref={tilt}
        to={page.to}
        className="lg lg-sheen d3 group flex h-full flex-col overflow-hidden rounded-2xl no-underline transition-transform duration-500"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={img(page.cover)}
            alt={page.coverAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />
          <span
            className="absolute inset-0"
            style={{ background: "linear-gradient(transparent 48%, rgb(14 6 4 / 0.5))" }}
          />
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[0.62rem] text-accent">
              {String(n).padStart(2, "0")}
            </span>
            <h3 className="text-[1.4rem] transition-colors group-hover:text-accent sm:text-[1.6rem]">
              {page.en}
            </h3>
            <span className="font-bn ml-auto text-mut">{page.bn}</span>
          </div>
          <p className="mt-3 mb-0 text-[0.92rem] text-mut">{page.blurb}</p>
          <span className="mt-5 font-mono text-[0.62rem] tracking-[0.18em] text-accent uppercase">
            Read on →
          </span>
        </div>
      </Link>
    </div>
  );
}

export default function Home() {
  const grid = useReveal();

  return (
    <>
      <section className="relative px-4 pt-24 pb-10 sm:px-6 sm:pt-32 lg:pt-36">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-9 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <p className="eyebrow mb-5 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>{site.place}</span>
                <span className="opacity-40">—</span>
                <span>{site.est}</span>
              </p>

              <h1 className="warm text-[2.3rem] leading-[1.05] sm:text-[3.4rem] lg:text-[4.2rem]">
                A Bengali kitchen by day.
                <br />
                <span className="text-accent italic">A light show</span> by night.
              </h1>

              <p className="mt-6 max-w-[48ch] text-[1.02rem] text-mut">
                Thala on steel plates, fish bought that morning, a container cafe
                on the roof, and a lawn the whole road slows down for after six.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-2.5">
                <a
                  href={`tel:${site.phones[0].tel}`}
                  className="lg lg-press lg-brass rounded-full px-6 py-3 text-sm font-semibold no-underline"
                >
                  Call {site.phones[0].label}
                </a>
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="lg lg-press rounded-full px-6 py-3 text-sm font-semibold no-underline"
                >
                  Get directions
                </a>
              </div>
            </div>

            {/* the mark carries the hero now — it says more than a headline can */}
            <div className="warm order-first flex justify-center lg:order-none lg:justify-end">
              <div className="w-full max-w-[280px] sm:max-w-[330px] lg:max-w-[400px]">
                <Logo size={400} rounded="rounded-[26px]" />
              </div>
            </div>
          </div>

          <div className="mt-12 lg:mt-16">
            <Slideshow slides={showcase} />
          </div>
        </div>
      </section>

      <Ticker />

      <Block>
        <div ref={grid}>
          <div className="reveal mb-8 flex items-end justify-between gap-6" data-reveal>
            <div>
              <p className="eyebrow mb-3">The house</p>
              <h2 className="max-w-[14ch] text-[2rem] sm:text-[2.8rem]">
                Five rooms, one gate.
              </h2>
            </div>
            <span className="font-bn hidden text-2xl text-mut sm:block">
              পাঁচটি ঘর
            </span>
          </div>

          <div className="grid items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {pages.map((p, i) => (
              <PageCard key={p.to} page={p} n={i + 1} />
            ))}
          </div>
        </div>
      </Block>
    </>
  );
}
