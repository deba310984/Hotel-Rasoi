import { Link } from "react-router-dom";
import { site } from "../data/site";

export default function NotFound() {
  return (
    <section className="px-4 pt-32 pb-20 sm:px-6 sm:pt-44">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow mb-4">Wrong turn</p>
        <h1 className="max-w-[16ch] text-[2.4rem] sm:text-[3.6rem]">
          Nothing at this address.
        </h1>
        <p className="mt-5 max-w-[46ch] text-mut">
          The page you asked for is not on the site. The kitchen, the roof and
          the hall are all still where they were.
        </p>
        <div className="mt-8 flex flex-wrap gap-2.5">
          <Link
            to="/"
            className="lg lg-press lg-brass rounded-full px-6 py-3 text-sm font-semibold no-underline"
          >
            Back to the front
          </Link>
          <a
            href={`tel:${site.phones[0].tel}`}
            className="lg lg-press rounded-full px-6 py-3 text-sm font-semibold no-underline"
          >
            Call {site.phones[0].label}
          </a>
        </div>
      </div>
    </section>
  );
}
