import { useCallback, useEffect, useState } from "react";

const KEY = "rasoi-theme";

/**
 * Night is the default: the place is a light show after six, and that is
 * what the site should open on. The choice is remembered per visitor.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    const attr = document.documentElement.dataset.theme;
    return attr === "day" ? "day" : "night";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "night" ? "#180A08" : "#F7F1E4");
    try {
      window.localStorage?.setItem(KEY, theme);
    } catch {
      /* private mode — fine, just don't remember */
    }
  }, [theme]);

  const flip = useCallback(
    () => setTheme((t) => (t === "night" ? "day" : "night")),
    []
  );

  return { theme, isNight: theme === "night", flip };
}
