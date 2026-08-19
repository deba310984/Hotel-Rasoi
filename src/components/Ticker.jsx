import { ticker } from "../data/site";

/**
 * The dishes people actually say out loud at the counter, running past on
 * a glass rail. Two copies so the loop is seamless.
 */
export default function Ticker() {
  const row = [...ticker, ...ticker];
  return (
    <div
      className="lg edge-fade relative overflow-hidden border-x-0 py-3"
      aria-hidden="true"
    >
      <div
        className="flex w-max gap-9 whitespace-nowrap"
        style={{ animation: "ticker 46s linear infinite" }}
      >
        {row.map((word, i) => (
          <span
            key={i}
            className="font-bn flex items-center gap-9 text-[1.2rem] text-ink/70"
          >
            {word}
            <span className="h-1 w-1 rotate-45 bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}
