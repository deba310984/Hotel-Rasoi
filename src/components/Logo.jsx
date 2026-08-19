import { img } from "../data/site";

/**
 * The logo artwork is printed on cream, so it always gets its own paper to
 * sit on rather than being knocked out onto whichever theme is running.
 * On the day theme the plate matches the page and disappears; at night it
 * reads as an enamel sign on a dark wall, which is the intent.
 */
export default function Logo({ size = 120, className = "", rounded = "rounded-2xl" }) {
  return (
    <span
      className={`plate inline-flex items-center justify-center overflow-hidden ${rounded} ${className}`}
      style={{ width: size, maxWidth: "100%", padding: "5%" }}
    >
      <img
        src={img("logo.png")}
        alt="Rasoi — হোটেল অ্যান্ড রেস্তোরাঁ, আদি বাঙালি স্বাদ, estd. 2025"
        width={932}
        height={1100}
        className="h-auto w-full"
      />
    </span>
  );
}
