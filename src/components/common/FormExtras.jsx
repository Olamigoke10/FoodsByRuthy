import React from "react";
import { SITE } from "../../data/site";

/** Spam trap: hidden from people and screen readers, tempting to bots. */
export const SpamTrap = ({ value, onChange }) => (
  <div className="hidden" aria-hidden="true">
    <label>
      Website
      <input name="website" tabIndex={-1} autoComplete="off" value={value} onChange={onChange} />
    </label>
  </div>
);

export const SendError = ({ show, className = "" }) => (
  <div role="alert" className={className}>
    {show && (
      <p className="rounded-xl bg-corn px-4 py-3 font-semibold">
        Sorry, that didn&apos;t send. Please try again, or call us on{" "}
        <a href={SITE.phoneHref} className="text-link whitespace-nowrap">
          {SITE.phone}
        </a>
        .
      </p>
    )}
  </div>
);
