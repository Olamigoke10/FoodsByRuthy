import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import chicken from "../assets/imgs/dish-chicken.webp";
import { DateField, GuestsField, TimeField } from "../components/common/BookingFields";
import { SendError, SpamTrap } from "../components/common/FormExtras";
import { GUEST_OPTIONS, SITE, TIME_SLOTS, formatTime, guestLabel, todayISO } from "../data/site";
import useSendForm from "../hooks/useSendForm";

// The home page's quick form passes its choices in the URL; ignore anything invalid.
const readParams = (params) => {
  const date = params.get("date") ?? "";
  const time = params.get("time");
  const guests = params.get("guests");
  return {
    name: "",
    email: "",
    phone: "",
    notes: "",
    website: "",
    date: /^\d{4}-\d{2}-\d{2}$/.test(date) && date >= todayISO() ? date : "",
    time: TIME_SLOTS.includes(time) ? time : "19:00",
    guests: GUEST_OPTIONS.includes(guests) ? guests : "2",
  };
};

const formatDate = (iso) =>
  new Date(`${iso}T12:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

const PhoneLink = () => (
  <a href={SITE.phoneHref} className="text-link whitespace-nowrap">
    {SITE.phone}
  </a>
);

const Reservations = () => {
  const [params] = useSearchParams();
  const [form, setForm] = useState(() => readParams(params));
  const { status, send, reset } = useSendForm("booking");
  const submitted = status === "sent";
  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    send(form);
  };

  useEffect(() => {
    if (submitted) window.scrollTo(0, 0);
  }, [submitted]);

  return (
    <div className="relative overflow-clip bg-flame text-white">
      <div className="wrap relative grid gap-10 pb-16 pt-10 md:pb-24 lg:min-h-[calc(100svh-4.75rem)] lg:grid-cols-2 lg:gap-16 lg:pt-16">
        <div className="relative z-10">
          <h1 className="title-xl text-[clamp(4rem,9vw,8.5rem)]!">
            {submitted ? "Request received" : "Reserve a table"}
          </h1>
          <p className="mt-6 max-w-md text-lg font-medium leading-snug md:text-xl">
            {submitted
              ? "We will confirm your table by phone or email shortly."
              : "Tell us when you would like to visit. We will follow up to confirm."}
          </p>
        </div>
        <img
          src={chicken}
          alt=""
          className="absolute -bottom-72 -left-24 hidden w-[36rem] rotate-[60deg] drop-shadow-[1.8rem_-0.4rem_0_rgb(43_16_36/0.28)] lg:block"
        />

        <div className="relative z-10 self-start rounded-3xl bg-white p-6 text-aubergine sm:p-9">
          {submitted ? (
            <div role="status">
              <h2 className="title-lg">
                {formatDate(form.date)}, {formatTime(form.time)}
              </h2>
              <p className="mt-5 text-lg">
                Table for {form.guests === "9+" ? "nine or more" : form.guests}, under {form.name}. For same-day
                bookings, please call <PhoneLink />.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/menu" className="btn btn-dark">
                  See the menu
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    reset();
                    setForm(readParams(new URLSearchParams()));
                  }}
                  className="btn btn-line"
                >
                  New request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-6">
              <div className="sm:col-span-6">
                <DateField value={form.date} onChange={onChange} />
              </div>
              <div className="sm:col-span-3">
                <TimeField value={form.time} onChange={onChange} />
              </div>
              <div className="sm:col-span-3">
                <GuestsField value={form.guests} onChange={onChange} />
              </div>
              {form.guests === "9+" && (
                <p className="rounded-xl bg-corn px-4 py-3 font-semibold sm:col-span-6">
                  For {guestLabel("9+")}, please call us on <PhoneLink /> so we can set the room up.
                </p>
              )}
              <div className="sm:col-span-6">
                <label htmlFor="name" className="field-label">
                  Full name
                </label>
                <input id="name" name="name" required autoComplete="name" value={form.name} onChange={onChange} className="field" />
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="email" className="field-label">
                  Email
                </label>
                <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} className="field" />
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="phone" className="field-label">
                  Phone
                </label>
                <input id="phone" name="phone" type="tel" required autoComplete="tel" value={form.phone} onChange={onChange} className="field" />
              </div>
              <div className="sm:col-span-6">
                <label htmlFor="notes" className="field-label">
                  Special requests (optional)
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  value={form.notes}
                  onChange={onChange}
                  placeholder="Allergies, occasion, seating preference"
                  className="field resize-y"
                />
              </div>
              <SpamTrap value={form.website} onChange={onChange} />
              <button type="submit" disabled={status === "sending"} className="btn btn-dark sm:col-span-6">
                {status === "sending" ? "Sending…" : "Request this table"}
              </button>
              <SendError show={status === "error"} className="empty:hidden sm:col-span-6" />
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reservations;
