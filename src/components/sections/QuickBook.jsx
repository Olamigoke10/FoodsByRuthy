import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SITE } from "../../data/site";
import { DateField, GuestsField, TimeField } from "../common/BookingFields";

const QuickBook = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ date: "", time: "19:00", guests: "2" });
  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    navigate(`/reservations?${new URLSearchParams(form)}`);
  };

  return (
    <section className="bg-corn py-20 md:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:items-end lg:gap-16">
        <div>
          <h2 className="title-lg">When are you coming?</h2>
          <p className="mt-6 max-w-md">
            For tonight, or for nine or more, call us on{" "}
            <a href={SITE.phoneHref} className="text-link whitespace-nowrap">
              {SITE.phone}
            </a>
            .
          </p>
        </div>
        <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-3">
          <DateField value={form.date} onChange={onChange} />
          <TimeField value={form.time} onChange={onChange} />
          <GuestsField value={form.guests} onChange={onChange} />
          <button type="submit" className="btn btn-dark sm:col-span-3">
            Continue to booking
          </button>
        </form>
      </div>
    </section>
  );
};

export default QuickBook;
