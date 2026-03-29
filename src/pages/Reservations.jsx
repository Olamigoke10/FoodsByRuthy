import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarCheck, Clock, Users, CheckCircle } from "lucide-react";
import bGroundImg from "../assets/imgs/ruthyhero.jpg";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  guests: "2",
  notes: "",
};

const Reservations = () => {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 bg-stone-100">
        <div className="max-w-lg mx-auto text-center bg-white rounded-2xl shadow-lg p-10 border border-stone-200">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 text-orange-600 mb-6">
            <CheckCircle className="w-9 h-9" />
          </div>
          <h1 className="text-2xl font-bold text-stone-900 mb-3">Request received</h1>
          <p className="text-stone-600 mb-8">
            Thank you, {form.name || "guest"}. We will confirm your table by phone or email shortly. For same-day
            bookings, please call{" "}
            <a href="tel:+15551234567" className="text-orange-600 font-medium hover:underline">
              (555) 123-4567
            </a>
            .
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/menu"
              className="px-6 py-3 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors"
            >
              Browse the menu
            </Link>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setForm(initialForm);
              }}
              className="px-6 py-3 border border-stone-300 rounded-lg font-medium text-stone-700 hover:bg-stone-50 transition-colors"
            >
              New request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 relative">
      <div
        className="absolute inset-0 bg-cover bg-center z-0 bg-fixed opacity-90"
        style={{ backgroundImage: `url(${bGroundImg})` }}
      />
      <div className="absolute inset-0 bg-stone-900/75 z-0" />

      <div className="max-w-xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">Reserve a table</h1>
          <p className="text-orange-100 text-lg">Tell us when you would like to visit. We will follow up to confirm.</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/95 backdrop-blur rounded-2xl shadow-xl p-6 md:p-8 space-y-5 border border-white/20"
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1">
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-lg border border-stone-300 px-4 py-2.5 text-stone-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-1">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-lg border border-stone-300 px-4 py-2.5 text-stone-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-1">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-lg border border-stone-300 px-4 py-2.5 text-stone-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="date" className="flex items-center gap-1 text-sm font-medium text-stone-700 mb-1">
                <CalendarCheck className="w-4 h-4 text-orange-600" />
                Date
              </label>
              <input
                id="date"
                name="date"
                type="date"
                required
                value={form.date}
                onChange={handleChange}
                className="w-full rounded-lg border border-stone-300 px-4 py-2.5 text-stone-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
              />
            </div>
            <div>
              <label htmlFor="time" className="flex items-center gap-1 text-sm font-medium text-stone-700 mb-1">
                <Clock className="w-4 h-4 text-orange-600" />
                Time
              </label>
              <input
                id="time"
                name="time"
                type="time"
                required
                value={form.time}
                onChange={handleChange}
                className="w-full rounded-lg border border-stone-300 px-4 py-2.5 text-stone-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
              />
            </div>
            <div>
              <label htmlFor="guests" className="flex items-center gap-1 text-sm font-medium text-stone-700 mb-1">
                <Users className="w-4 h-4 text-orange-600" />
                Guests
              </label>
              <select
                id="guests"
                name="guests"
                value={form.guests}
                onChange={handleChange}
                className="w-full rounded-lg border border-stone-300 px-4 py-2.5 text-stone-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={String(n)}>
                    {n} {n === 1 ? "guest" : "guests"}
                  </option>
                ))}
                <option value="9+">9+ (call us)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-stone-700 mb-1">
              Special requests (optional)
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              value={form.notes}
              onChange={handleChange}
              placeholder="Allergies, occasion, seating preference…"
              className="w-full rounded-lg border border-stone-300 px-4 py-2.5 text-stone-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none resize-y min-h-[88px]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-colors shadow-md"
          >
            Submit request
          </button>
          <p className="text-xs text-stone-500 text-center">
            This demo does not send data to a server. In production, connect this form to your booking system or email
            API.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Reservations;
