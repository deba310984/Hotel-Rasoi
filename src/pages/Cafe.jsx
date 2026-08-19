import { cafe, pages, nextAfter, img } from "../data/site";
import { Block, PageHeader, Lines, Plate, NextPage } from "../components/Section";

const page = pages[2];

export default function Cafe() {
  return (
    <>
      <PageHeader
        index="03"
        en={page.en}
        bn={page.bn}
        title="A touch of Bengal, one floor up."
        lede="A container kitchen with a deck on top, ten tables, lanterns on chains. Coffee and cutlets until ten. Climb the side stair — you do not have to walk through the restaurant."
        cover={img(page.cover)}
        coverAlt={page.coverAlt}
      />

      <Block>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
          <Plate
            src={cafe.shot}
            alt={cafe.alt}
            cap="বং Cafe, side stair, 7 pm"
            ratio="aspect-[4/5]"
          />
          <div className="reveal" data-reveal>
            <p className="eyebrow mb-4">What is up there</p>
            <Lines items={cafe.lines} />
            <div className="fringe mt-8" aria-hidden="true" />
          </div>
        </div>
      </Block>

      <NextPage next={nextAfter(page.to)} />
    </>
  );
}
