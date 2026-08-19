import { menu, kitchenShots, pages, nextAfter, img } from "../data/site";
import { Block, PageHeader, Plate, NextPage } from "../components/Section";
import { useTilt3D } from "../hooks/useTilt3D";

const page = pages[0];

function MenuCard({ group }) {
  const ref = useTilt3D({ max: 5, scale: 1.008, scrollTilt: 3 });

  return (
    <div className="stage-near reveal" data-reveal>
      <div
        ref={ref}
        className="lg lg-sheen d3 h-full rounded-2xl p-5 transition-transform duration-500 sm:p-7"
      >
        <h3 className="text-[1.35rem]">{group.en}</h3>
        <p className="font-bn mt-1 mb-1.5 text-[1.05rem] text-accent">{group.bn}</p>
        <p className="mb-6 font-mono text-[0.6rem] tracking-[0.12em] text-mut uppercase">
          {group.note}
        </p>

        <div className="flex flex-col">
          {group.dishes.map((d) => (
            <div
              key={d.n}
              className="flex items-baseline gap-2.5 border-t py-3"
              style={{ borderColor: "var(--line)" }}
            >
              <div className="min-w-0">
                <b className="text-[0.98rem] font-semibold">{d.n}</b>
                {d.d && (
                  <small className="block text-[0.82rem] leading-snug text-mut">
                    {d.d}
                  </small>
                )}
              </div>
              <i
                className="mb-1 min-w-4 flex-1 self-end border-b"
                style={{ borderColor: "var(--line)", borderBottomStyle: "dotted" }}
              />
              <span className="font-mono text-[0.85rem] text-accent">{d.p}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Kitchen() {
  return (
    <>
      <PageHeader
        index="01"
        en={page.en}
        bn={page.bn}
        title={
          <>
            Cooked the way your <em className="text-accent">thakuma</em> cooked it.
          </>
        }
        lede="Rice, freshwater fish, mustard, poppy seed, ghee. The full thala comes out on a steel plate with seven bowls around it. The tandoor is lit at five, not before."
        cover={img(page.cover)}
        coverAlt={page.coverAlt}
      />

      <Block>
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
          {menu.map((g) => (
            <MenuCard key={g.en} group={g} />
          ))}
        </div>

        <div className="fringe mt-10" aria-hidden="true" />

        <div className="mt-10 grid items-start gap-4 sm:grid-cols-3 sm:gap-5">
          <Plate {...kitchenShots[0]} className="sm:col-span-2" ratio="aspect-[16/10]" />
          <Plate {...kitchenShots[1]} ratio="aspect-[4/5] sm:aspect-[3/4]" />
        </div>
      </Block>

      <NextPage next={nextAfter(page.to)} />
    </>
  );
}
