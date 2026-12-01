import { useCallback, useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { Menu } from "./components/Menu";
import { Cursor } from "./components/Cursor";
import { ScrollManager } from "./components/ScrollManager";
import { useParallax } from "./hooks/useParallax";

/** Site shell shared by every route: header, menu, cursor, grain. */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((open) => !open), []);

  // Close the menu on navigation; return focus to its button when it closes.
  useEffect(closeMenu, [location.key, closeMenu]);
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !menuOpen) menuButton.current?.focus({ preventScroll: true });
    wasOpen.current = menuOpen;
  }, [menuOpen]);

  useParallax([location.pathname]);

  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header ref={menuButton} menuOpen={menuOpen} onToggleMenu={toggleMenu} />
      <Menu open={menuOpen} onClose={closeMenu} />
      <div inert={menuOpen}>
        <Outlet />
      </div>
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <ScrollManager />
    </div>
  );
}
