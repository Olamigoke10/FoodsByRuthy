import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram } from "lucide-react";
import { DIRECTIONS_URL, NAV_LINKS, SITE } from "../../data/site";

const SOCIAL = [
  { href: "https://instagram.com", label: "Instagram", icon: Instagram },
  { href: "https://facebook.com", label: "Facebook", icon: Facebook },
];

const Footer = () => (
  <footer className="overflow-hidden bg-aubergine text-white">
    <div className="wrap pt-16 md:pt-20">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
        <div>
          <h2 className="title-md">Visit</h2>
          <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block hover:text-corn">
            {SITE.street}
            <br />
            {SITE.city}
          </a>
          <p className="mt-3 flex flex-wrap gap-x-6">
            <a href={SITE.phoneHref} className="hover:text-corn">
              {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className="hover:text-corn">
              {SITE.email}
            </a>
          </p>
        </div>
        <div>
          <h2 className="title-md">Hours</h2>
          <p className="mt-4">
            Tuesday to Sunday
            <br />
            11am to 10pm
          </p>
          <p className="mt-3 text-white/70">Closed Monday</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="title-md">Explore</h2>
          <ul className="mt-4 grid gap-1.5">
            {[...NAV_LINKS, { to: "/reservations", label: "Reservations" }].map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="hover:text-corn">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="title-md">Follow</h2>
          <div className="mt-4 flex gap-3">
            {SOCIAL.map(({ href, label, icon }) => {
              const Icon = icon;
              return (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-12 place-items-center rounded-full bg-white text-aubergine transition-colors hover:bg-corn"
              >
                <Icon className="size-5" />
              </a>
              );
            })}
          </div>
        </div>
      </div>
      <p className="mt-14 text-[0.9375rem] text-white/70">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </p>
    </div>
    <p
      aria-hidden
      className="mt-4 select-none whitespace-nowrap text-center font-display text-[16.7vw] font-extrabold leading-[0.72] tracking-[-0.05em] text-flame"
    >
      {SITE.name}
    </p>
  </footer>
);

export default Footer;
