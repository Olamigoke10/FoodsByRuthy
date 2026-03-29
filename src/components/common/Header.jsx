import { Menu, X } from "lucide-react";
import logo from "../../assets/imgs/resturantLogo.png";
import React, { useState, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

const useScrollDirection = () => {
  const [scrollDirection, setScrollDirection] = useState("up");
  const prevScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > prevScrollY.current && currentScrollY > 50) {
        setScrollDirection("down");
      } else {
        setScrollDirection("up");
      }
      prevScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return scrollDirection;
};

const Header = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const scrollDirection = useScrollDirection();
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setIsMobileOpen(false);
    };
    if (isMobileOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMobileOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const showSolidBar =
    isMobileOpen || !isHome || isScrolled || scrollDirection === "down";

  const barSurface = showSolidBar
    ? "bg-stone-950/92 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.25)]"
    : "bg-gradient-to-b from-black/50 to-transparent backdrop-blur-[2px]";

  const linkBase =
    "relative rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background,box-shadow,border-color] duration-300 ease-out ${barSurface}`}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[4.5rem] lg:px-8">
          <NavLink
            to="/"
            className="group flex min-w-0 shrink items-center gap-2 sm:gap-3"
            onClick={() => setIsMobileOpen(false)}
          >
            <img
              src={logo}
              alt="FoodsByRuthy home"
              className="h-9 w-auto shrink-0 sm:h-10 lg:h-11"
            />
            <span className="truncate font-semibold tracking-tight text-white drop-shadow-sm sm:text-[0.95rem] lg:text-base">
              <span className="sm:hidden">Ruthy&apos;s</span>
              <span className="hidden sm:inline">FoodsByRuthy</span>
            </span>
          </NavLink>

          <nav
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] p-1 shadow-inner lg:flex"
            aria-label="Main"
          >
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `${linkBase} ${
                    isActive
                      ? "bg-orange-500/25 text-orange-100 shadow-sm"
                      : "text-white/90 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 lg:gap-3">
            <NavLink
              to="/reservations"
              className="hidden rounded-full bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-orange-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950 lg:inline-flex"
            >
              Reserve
            </NavLink>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 lg:hidden"
              onClick={() => setIsMobileOpen((o) => !o)}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            >
              {isMobileOpen ? <X className="h-6 w-6" strokeWidth={2} /> : <Menu className="h-6 w-6" strokeWidth={2} />}
            </button>
          </div>
        </div>
      </header>

      {isMobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close menu"
          />

          <nav
            className="absolute left-3 right-3 top-[calc(4rem+env(safe-area-inset-top))] max-h-[min(78dvh,calc(100dvh-5.5rem))] overflow-y-auto overscroll-contain rounded-2xl border border-white/15 bg-stone-950/98 p-4 shadow-2xl sm:left-4 sm:right-4"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            <p className="mb-3 border-b border-white/10 pb-3 text-xs font-medium uppercase tracking-widest text-orange-300/90">
              Navigate
            </p>
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    onClick={() => setIsMobileOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-base font-medium transition ${
                        isActive
                          ? "bg-orange-500/20 text-orange-200"
                          : "text-white/95 hover:bg-white/10"
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-white/10 pt-4">
              <NavLink
                to="/reservations"
                onClick={() => setIsMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-xl bg-orange-500 px-4 py-3.5 text-base font-semibold text-white shadow-lg transition hover:bg-orange-400"
              >
                Make a reservation
              </NavLink>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
