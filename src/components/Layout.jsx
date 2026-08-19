import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";
import VantaBackground from "./VantaBackground";
import TopBar from "./TopBar";
import MenuOverlay from "./MenuOverlay";
import Footer from "./Footer";

export default function Layout() {
  const { theme, isNight, flip } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the menu behind you on a route change — including a browser Back,
  // which no link handler would catch. Adjusting during render rather than in
  // an effect avoids a second paint with the sheet still open.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (menuOpen) setMenuOpen(false);
  }

  // New page, top of the page.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <VantaBackground theme={theme} />

      <a
        href="#main"
        className="lg sr-only rounded-full px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70]"
      >
        Skip to the page
      </a>

      <TopBar
        open={menuOpen}
        onToggle={() => setMenuOpen((v) => !v)}
        isNight={isNight}
        onFlip={flip}
      />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main id="main" key={pathname} className="page-in">
        <Outlet context={{ isNight, theme }} />
      </main>

      <Footer />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
