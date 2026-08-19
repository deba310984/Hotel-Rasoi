import { site, firstTime, pages, nextAfter, img } from "../data/site";
import { Block, PageHeader, NextPage } from "../components/Section";
import { useTilt3D } from "../hooks/useTilt3D";

const page = pages[4];

function Row({ label, children }) {
  return (
    <div className="border-t pt-3.5 pb-1.5" style={{ borderColor: "var(--line)" }}>
      <dt className="mb-1 font-mono text-[0.6rem] tracking-[0.2em] text-mut uppercase">
        {label}
      </dt>
      <dd className="m-0 text-[1.02rem] font-semibold">{children}</dd>
    </div>
  );
}

export default function Visit() {
  const card = useTilt3D({ max: 6, scale: 1.012 });

  return (
    <>
      <PageHeader
        index="05"
        en={page.en}
        bn={page.bn}
        title="Find us by the lights."
        lede="Look for the two lit columns and the sign on the roof. If you have passed the butterfly, you have gone too far."
        cover={img(page.cover)}
        coverAlt={page.coverAlt}
      />

      <Block>
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <dl className="reveal m-0 grid gap-2" data-reveal>
            <Row label="Address">{site.place}, West Bengal</Row>
            <Row label="Restaurant">{site.hours.restaurant}</Row>
            <Row label="Rooftop cafe">{site.hours.cafe}</Row>
            <Row label="Call">
              <span className="flex flex-wrap gap-2 pt-1.5">
                {site.phones.map((p) => (
                  <a
                    key={p.tel}
                    href={`tel:${p.tel}`}
                    className="lg lg-press chip no-underline"
                  >
                    {p.label}
                  </a>
                ))}
              </span>
            </Row>
            <Row label="Book a function">
              <a
                href={`tel:${site.phones[1].tel}`}
                className="no-underline transition-colors hover:text-accent"
              >
                Ring {site.phones[1].label}
              </a>
            </Row>
            <Row label="Getting here">
              <a
                href={site.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="no-underline transition-colors hover:text-accent"
              >
                Open in maps →
              </a>
            </Row>
          </dl>

          <div className="stage-near reveal" data-reveal>
            <div
              ref={card}
              className="lg lg-strong lg-brass lg-sheen d3 rounded-2xl p-6 transition-transform duration-500 sm:p-9"
            >
              <p className="eyebrow mb-3">First time here</p>
              <h2 className="mb-6 text-[1.7rem] sm:text-[2rem]">Order this.</h2>
              <ol className="m-0 list-none p-0">
                {firstTime.map((t, i) => (
                  <li
                    key={t}
                    className="flex gap-4 border-t py-3.5"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <span className="font-mono text-[0.68rem] text-accent">
                      0{i + 1}
                    </span>
                    <span className="text-[0.98rem]">{t}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 mb-0 text-sm text-mut">
                Come at 5:30. You get the food hot and the lights coming on.
              </p>
            </div>
          </div>
        </div>

        <div className="fringe mt-12" aria-hidden="true" />
      </Block>

      <NextPage next={nextAfter(page.to)} />
    </>
  );
}
