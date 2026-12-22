import React from "react";
import { DIRECTIONS_URL, SITE } from "../../data/site";
import useOpenStatus from "../../hooks/useOpenStatus";

const VisitStrip = () => {
  const { open, label } = useOpenStatus();
  return (
    <section aria-label="Hours and location" className="relative z-10 bg-aubergine text-white">
      <div className="wrap grid gap-x-10 gap-y-4 py-6 md:min-h-24 md:grid-cols-3 md:items-center">
        <p className="leading-snug">
          <span className="flex items-center gap-2.5 font-bold">
            <span className={`size-2.5 rounded-full ${open ? "bg-corn" : "bg-white/40"}`} aria-hidden />
            {label}
          </span>
          <span className="text-white/75">Tuesday to Sunday, 11am to 10pm</span>
        </p>
        <p className="leading-snug">
          <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="font-bold hover:text-corn">
            {SITE.street}
          </a>
          <br />
          <span className="text-white/75">{SITE.city}</span>
        </p>
        <p className="leading-snug">
          <strong>Tonight</strong>
          <br />
          <span className="text-white/75">Chef&apos;s seasonal specials. Ask your server.</span>
        </p>
      </div>
    </section>
  );
};

export default VisitStrip;
