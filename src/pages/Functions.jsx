import { functionShots, functionLines, site, pages, nextAfter, img } from "../data/site";
import { Block, PageHeader, Lines, NextPage } from "../components/Section";
import Gallery from "../components/Gallery";

const page = pages[3];

export default function Functions() {
  return (
    <>
      <PageHeader
        index="04"
        en={page.en}
        bn={page.bn}
        title={<>Weddings, annaprashan, reception, band night.</>}
        lede="An air-conditioned hall for 300, a lawn for more, rooms upstairs for the family, and a kitchen that caters off-site across Purba Bardhaman."
        cover={img(page.cover)}
        coverAlt={page.coverAlt}
      />

      <Block>
        <Gallery shots={functionShots} label="Hall, lawn and stage" />

        <div
          className="lg lg-sheen reveal mt-10 rounded-2xl p-5 sm:p-8"
          data-reveal
        >
          <p className="eyebrow mb-4">What comes with the hall</p>
          <Lines items={functionLines} />
          <a
            href={`tel:${site.phones[1].tel}`}
            className="lg lg-press lg-brass mt-7 inline-block rounded-full px-6 py-3 text-sm font-semibold no-underline"
          >
            Ring {site.phones[1].label} to hold a date
          </a>
          <p className="mt-3 mb-0 font-mono text-[0.62rem] tracking-[0.14em] text-mut uppercase">
            Hall dates go fast in winter
          </p>
        </div>
      </Block>

      <NextPage next={nextAfter(page.to)} />
    </>
  );
}
