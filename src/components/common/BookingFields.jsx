import React, { useEffect, useRef } from "react";
import { GUEST_OPTIONS, TIME_SLOTS, formatTime, guestLabel, isClosedOn, todayISO } from "../../data/site";

export const DateField = ({ value, onChange }) => {
  const ref = useRef(null);
  const closed = isClosedOn(value);

  useEffect(() => {
    ref.current.setCustomValidity(closed ? "We're closed on Mondays. Please choose another day." : "");
  }, [closed]);

  return (
    <div>
      <label htmlFor="date" className="field-label">
        Date
      </label>
      <input
        ref={ref}
        id="date"
        name="date"
        type="date"
        required
        min={todayISO()}
        value={value}
        onChange={onChange}
        aria-invalid={closed}
        aria-describedby="date-note"
        className="field"
      />
      <p id="date-note" role="status" className="text-[0.9375rem] font-semibold text-flame-deep empty:hidden">
        {closed && "We're closed on Mondays."}
      </p>
    </div>
  );
};

export const TimeField = ({ value, onChange }) => (
  <div>
    <label htmlFor="time" className="field-label">
      Time
    </label>
    <select id="time" name="time" value={value} onChange={onChange} className="field">
      {TIME_SLOTS.map((t) => (
        <option key={t} value={t}>
          {formatTime(t)}
        </option>
      ))}
    </select>
  </div>
);

export const GuestsField = ({ value, onChange }) => (
  <div>
    <label htmlFor="guests" className="field-label">
      Guests
    </label>
    <select id="guests" name="guests" value={value} onChange={onChange} className="field">
      {GUEST_OPTIONS.map((n) => (
        <option key={n} value={n}>
          {guestLabel(n)}
        </option>
      ))}
    </select>
  </div>
);
