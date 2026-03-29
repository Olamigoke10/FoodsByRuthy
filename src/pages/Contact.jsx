import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Mail, Send, MessageSquare, ArrowRight } from "lucide-react";

const Contact = () => {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", topic: "general", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="relative min-h-screen overflow-hidden pb-20 pt-[calc(5.5rem+env(safe-area-inset-top))]">
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-stone-100 via-orange-50/30 to-stone-100" />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(251,191,36,0.12),transparent)]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-12 text-center md:mb-14">
          <p className="font-sans mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-amber-700/90">
            FoodsByRuthy
          </p>
          <h1 className="font-display text-4xl font-semibold text-stone-900 sm:text-5xl md:text-6xl">Contact</h1>
          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
          <p className="font-sans mx-auto mt-6 max-w-2xl text-base leading-relaxed text-stone-600 md:text-lg">
            Reservations, large parties, catering, or a quick question—we read every message and reply within one business
            day.
          </p>
        </header>

        <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href="tel:+15551234567"
            className="font-sans group flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition hover:border-amber-300 hover:shadow-md"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <Phone className="h-6 w-6" aria-hidden />
            </span>
            <span className="min-w-0 text-left">
              <span className="block text-xs font-semibold uppercase tracking-wide text-stone-500">Call</span>
              <span className="block font-semibold text-stone-900">(555) 123-4567</span>
            </span>
            <ArrowRight className="ml-auto h-5 w-5 shrink-0 text-stone-400 transition group-hover:translate-x-0.5 group-hover:text-amber-600" />
          </a>
          <a
            href="mailto:hello@foodsbyruthy.com"
            className="font-sans group flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition hover:border-amber-300 hover:shadow-md"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <Mail className="h-6 w-6" aria-hidden />
            </span>
            <span className="min-w-0 text-left">
              <span className="block text-xs font-semibold uppercase tracking-wide text-stone-500">Email</span>
              <span className="block truncate font-semibold text-stone-900">hello@foodsbyruthy.com</span>
            </span>
            <ArrowRight className="ml-auto h-5 w-5 shrink-0 text-stone-400 transition group-hover:translate-x-0.5 group-hover:text-amber-600" />
          </a>
          <div className="font-sans flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:col-span-2 lg:col-span-2">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-stone-100 text-stone-700">
              <Clock className="h-6 w-6" aria-hidden />
            </span>
            <div className="min-w-0">
              <span className="block text-xs font-semibold uppercase tracking-wide text-stone-500">Hours</span>
              <span className="block text-sm font-medium text-stone-900">Tue–Sun · 11am–10pm</span>
              <span className="block text-sm text-stone-500">Monday · Closed</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-md">
              <div className="border-b border-stone-100 px-6 py-5">
                <h2 className="font-display text-2xl font-semibold text-stone-900">Visit us</h2>
                <p className="font-sans mt-1 text-sm text-stone-500">Street parking &amp; nearby garage</p>
              </div>
              <div className="px-6 py-5">
                <div className="font-sans flex gap-4 text-stone-700">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
                  <div>
                    <p className="font-medium text-stone-900">142 Oak Street</p>
                    <p>Riverside, CA 92501</p>
                    <Link
                      to="/reservations"
                      className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-amber-700 hover:text-amber-800"
                    >
                      Book a table
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="aspect-[16/10] min-h-[200px] w-full bg-stone-200">
                <iframe
                  title="Restaurant location map"
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-117.42%2C33.95%2C-117.35%2C34.02&amp;layer=mapnik"
                />
              </div>
            </div>

            <div className="font-sans rounded-2xl border border-dashed border-amber-300/60 bg-amber-50/50 p-5 text-sm text-stone-700">
              <p className="font-display text-lg font-semibold text-stone-900">Catering &amp; events</p>
              <p className="mt-2 leading-relaxed">
                For off-site catering or buyouts, include your date and headcount in your message—we&apos;ll follow up
                with a custom quote.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-lg">
              <div className="border-b border-stone-100 bg-gradient-to-r from-stone-50 to-white px-6 py-5 md:px-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                    <MessageSquare className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-stone-900">Send a message</h2>
                    <p className="font-sans text-sm text-stone-500">We never share your details.</p>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-8">
                {sent ? (
                  <div className="py-6 text-center md:py-10">
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg">
                      <Send className="h-8 w-8" aria-hidden />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-stone-900">Thank you</h3>
                    <p className="font-sans mx-auto mt-3 max-w-md text-stone-600">
                      Your note is on its way. We&apos;ll reply to{" "}
                      <span className="font-medium text-stone-900">{form.email || "you"}</span> soon.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setForm({ name: "", email: "", phone: "", topic: "general", message: "" });
                      }}
                      className="font-sans mt-8 inline-flex items-center justify-center rounded-full border border-stone-300 px-6 py-2.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-50"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="font-sans mb-1.5 block text-sm font-medium text-stone-700">
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          required
                          autoComplete="name"
                          value={form.name}
                          onChange={handleChange}
                          className="font-sans w-full rounded-xl border border-stone-300 bg-stone-50/50 px-4 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-500/30"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="font-sans mb-1.5 block text-sm font-medium text-stone-700">
                          Phone <span className="font-normal text-stone-400">(optional)</span>
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={handleChange}
                          className="font-sans w-full rounded-xl border border-stone-300 bg-stone-50/50 px-4 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-500/30"
                          placeholder="(555) 000-0000"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="font-sans mb-1.5 block text-sm font-medium text-stone-700">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        className="font-sans w-full rounded-xl border border-stone-300 bg-stone-50/50 px-4 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-500/30"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-topic" className="font-sans mb-1.5 block text-sm font-medium text-stone-700">
                        Topic
                      </label>
                      <select
                        id="contact-topic"
                        name="topic"
                        value={form.topic}
                        onChange={handleChange}
                        className="font-sans w-full rounded-xl border border-stone-300 bg-stone-50/50 px-4 py-3 text-stone-900 outline-none transition focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-500/30"
                      >
                        <option value="general">General question</option>
                        <option value="reservation">Reservation help</option>
                        <option value="event">Private event / catering</option>
                        <option value="feedback">Feedback</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="font-sans mb-1.5 block text-sm font-medium text-stone-700">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={6}
                        value={form.message}
                        onChange={handleChange}
                        className="font-sans min-h-[140px] w-full resize-y rounded-xl border border-stone-300 bg-stone-50/50 px-4 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-500/30"
                        placeholder="Tell us how we can help…"
                      />
                    </div>
                    <button
                      type="submit"
                      className="font-sans w-full rounded-xl bg-stone-900 py-4 text-sm font-semibold text-white shadow-md transition hover:bg-amber-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                    >
                      Send message
                    </button>
                    <p className="font-sans text-center text-xs text-stone-500">
                      Demo form—connect to your email service or API when you deploy.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
