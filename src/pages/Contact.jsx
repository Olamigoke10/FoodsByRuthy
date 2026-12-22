import React, { useState } from "react";
import aubergine from "../assets/imgs/dish-aubergine.webp";
import Dish from "../components/common/Dish";
import PageHead from "../components/common/PageHead";
import { DIRECTIONS_URL, SITE } from "../data/site";
import useOpenStatus from "../hooks/useOpenStatus";

const EMPTY = { name: "", email: "", phone: "", topic: "general", message: "" };

const Contact = () => {
  const status = useOpenStatus();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <PageHead
        title="Contact"
        art={
          <Dish
            src={aubergine}
            className="absolute -bottom-10 right-4 z-20 w-32 md:-bottom-24 md:right-[6%] md:w-80"
          />
        }
      >
        Large parties, catering, or a quick question. We read every message and reply within one business day.
      </PageHead>

      <div className="wrap grid gap-16 py-20 md:py-32 lg:grid-cols-[1fr_1.35fr] lg:gap-24">
        <div className="space-y-10">
          <div>
            <a
              href={SITE.phoneHref}
              className="block font-display text-4xl font-extrabold leading-none tracking-tight hover:text-flame md:text-5xl"
            >
              {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className="text-link mt-4 inline-block break-all text-lg">
              {SITE.email}
            </a>
          </div>
          <div>
            <h2 className="title-md">Hours</h2>
            <p className="mt-3">
              Tuesday to Sunday, 11am to 10pm
              <br />
              Closed Monday
            </p>
            <p className="mt-2 font-bold text-flame">{status.label}</p>
          </div>
          <div>
            <h2 className="title-md">Find us</h2>
            <p className="mt-3">
              {SITE.street}, {SITE.city}
              <br />
              Street parking and a nearby garage
            </p>
            <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="text-link mt-3 inline-block">
              Get directions
            </a>
          </div>
          <div>
            <h2 className="title-md">Catering and events</h2>
            <p className="mt-3 max-w-md">
              For off-site catering or buyouts, include your date and headcount in your message. We&apos;ll follow up
              with a custom quote.
            </p>
          </div>
        </div>

        <div>
          {sent ? (
            <div role="status" className="rounded-3xl bg-corn p-8 md:p-12">
              <h2 className="title-lg">Thank you</h2>
              <p className="mt-6 max-w-md text-lg">
                Your note is on its way. We&apos;ll reply to <strong className="break-all">{form.email}</strong> soon.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setForm(EMPTY);
                }}
                className="btn btn-dark mt-8"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
              <h2 className="title-lg mb-3 sm:col-span-2">Send a message</h2>
              <div>
                <label htmlFor="contact-name" className="field-label">
                  Name
                </label>
                <input id="contact-name" name="name" required autoComplete="name" value={form.name} onChange={onChange} className="field" />
              </div>
              <div>
                <label htmlFor="contact-phone" className="field-label">
                  Phone (optional)
                </label>
                <input id="contact-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={onChange} className="field" />
              </div>
              <div>
                <label htmlFor="contact-email" className="field-label">
                  Email
                </label>
                <input id="contact-email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} className="field" />
              </div>
              <div>
                <label htmlFor="contact-topic" className="field-label">
                  Topic
                </label>
                <select id="contact-topic" name="topic" value={form.topic} onChange={onChange} className="field">
                  <option value="general">General question</option>
                  <option value="reservation">Reservation help</option>
                  <option value="event">Private event or catering</option>
                  <option value="feedback">Feedback</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="contact-message" className="field-label">
                  Message
                </label>
                <textarea id="contact-message" name="message" required rows={6} value={form.message} onChange={onChange} className="field resize-y" />
              </div>
              <button type="submit" className="btn btn-dark sm:col-span-2">
                Send message
              </button>
              <p className="text-[0.9375rem] text-aubergine-soft sm:col-span-2">
                We never share your details. Demo form: connect it to your email service or API when you deploy.
              </p>
            </form>
          )}
        </div>
      </div>

      <iframe
        title="Map of Riverside, where the restaurant is"
        className="block h-96 w-full border-0 bg-corn-soft"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-117.42%2C33.95%2C-117.35%2C34.02&amp;layer=mapnik"
      />
    </>
  );
};

export default Contact;
