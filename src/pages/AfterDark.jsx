import { darkShots, pages, nextAfter, img } from "../data/site";
import { Block, PageHeader, NextPage } from "../components/Section";
import Gallery from "../components/Gallery";

const page = pages[1];

export default function AfterDark() {
  return (
    <>
      <PageHeader
        index="02"
        en={page.en}
        bn={page.bn}
        title={<>Six o'clock, and everything switches on.</>}
        lede="The lit palm columns at the gate, the butterfly on the lawn, the Adiyogi arch by the porch. Families stop on the drive home just to walk the grounds. There is no ticket, and you can park anywhere."
        cover={img(page.cover)}
        coverAlt={page.coverAlt}
      />

      <Block>
        <Gallery shots={darkShots} label="The grounds after six" />
      </Block>

      <NextPage next={nextAfter(page.to)} />
    </>
  );
}
