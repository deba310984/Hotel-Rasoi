/**
 * The signature control: a brass bulb on a pull-chain. Flipping it does
 * what six o'clock does to the actual building — the indigo behind the
 * page warms to clay, and the cover photograph changes with it.
 */
export default function LightSwitch({ isNight, onFlip }) {
  return (
    <button
      type="button"
      onClick={onFlip}
      aria-pressed={isNight}
      className="lg lg-press group flex h-11 items-center gap-1.5 rounded-full pr-1 pl-1.5"
      title={isNight ? "Switch the lights off" : "Switch the lights on"}
    >
      <span className="relative grid h-8 w-8 place-items-center">
        <span
          className="absolute left-1/2 w-px -translate-x-1/2 bg-mut transition-all duration-500"
          style={{ top: isNight ? -5 : -10, height: 11, opacity: 0.65 }}
        />
        <span
          className="block h-3 w-3 rounded-full transition-all duration-700"
          style={{
            background: isNight
              ? "radial-gradient(circle at 35% 30%, var(--gold-hi), var(--accent))"
              : "color-mix(in oklab, var(--mut) 45%, transparent)",
            boxShadow: isNight
              ? "0 0 5px 1px color-mix(in oklab, var(--accent) 70%, transparent), 0 0 18px 4px color-mix(in oklab, var(--accent) 30%, transparent)"
              : "inset 0 1px 2px rgb(0 0 0 / 0.25)",
          }}
        />
      </span>
      <span className="pr-2.5 font-mono text-[0.6rem] tracking-[0.22em] uppercase">
        {isNight ? "Night" : "Day"}
      </span>
    </button>
  );
}
