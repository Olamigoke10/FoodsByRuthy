import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../../assets/imgs/resturantLogo.png";
import { NAV_LINKS, SITE } from "../../data/site";
import useOpenStatus from "../../hooks/useOpenStatus";

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const status = useOpenStatus();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-flame pt-[env(safe-area-inset-top)] text-white">
      <div className="wrap flex h-[4.75rem] items-center justify-between gap-4">
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-full">
          <img src={logo} alt="" width="56" height="56" className="-ml-1 size-14" />
          <span className="font-display text-2xl font-extrabold tracking-tight">{SITE.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `border-b-[3px] py-2 font-semibold transition-colors ${
                  isActive ? "border-corn" : "border-transparent hover:border-white/60"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link to="/reservations" className="btn btn-corn min-h-11! py-2!">
            Reserve a table
          </Link>
        </nav>

        <button
          type="button"
          className="-mr-2 grid size-12 place-items-center rounded-full lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="size-8" /> : <Menu className="size-8" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full flex h-[calc(100dvh-4.75rem-env(safe-area-inset-top))] flex-col overflow-y-auto bg-flame lg:hidden"
        >
          <nav aria-label="Mobile" className="wrap flex flex-1 flex-col pb-8 pt-4">
            {[{ to: "/", label: "Home" }, ...NAV_LINKS].map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-2 font-display text-6xl font-extrabold leading-none tracking-tight ${
                    isActive ? "text-corn" : ""
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <div className="mt-auto pt-10">
              <p className="mb-4 font-semibold">
                {status.label}
                <br />
                <a href={SITE.phoneHref} className="text-link">
                  {SITE.phone}
                </a>
              </p>
              <Link to="/reservations" onClick={() => setOpen(false)} className="btn btn-corn w-full">
                Reserve a table
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
