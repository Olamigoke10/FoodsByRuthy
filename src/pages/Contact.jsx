import React, { useState } from "react";
import { MapPin, Phone, Clock, Mail, Send } from "lucide-react";

const Contact = () => {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 bg-gradient-to-b from-stone-100 to-orange-50/40">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-3">Contact us</h1>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Questions, large parties, or catering? Send a message—we will get back within one business day.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-md border border-stone-200 p-6">
              <h2 className="font-semibold text-stone-900 text-lg mb-4">Visit</h2>
              <ul className="space-y-4 text-stone-700">
                <li className="flex gap-3">
                  <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <span>142 Oak Street, Riverside, CA 92501</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <a href="tel:+15551234567" className="hover:text-orange-600 font-medium">
                    (555) 123-4567
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <a href="mailto:hello@foodsbyruthy.com" className="hover:text-orange-600">
                    hello@foodsbyruthy.com
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-stone-900">Hours</p>
                    <p>Tuesday–Sunday · 11:00 am – 10:00 pm</p>
                    <p className="text-stone-500 text-sm">Monday · Closed</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-md aspect-video bg-stone-200">
              <iframe
                title="Restaurant location map"
                className="w-full h-full min-h-[220px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-117.42%2C33.95%2C-117.35%2C34.02&amp;layer=mapnik"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-md border border-stone-200 p-6 md:p-8">
              {sent ? (
                <div className="text-center py-8">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-orange-100 text-orange-600 mb-4">
                    <Send className="w-7 h-7" />
                  </div>
                  <h2 className="text-xl font-semibold text-stone-900 mb-2">Message sent</h2>
                  <p className="text-stone-600 mb-6">
                    Thanks for reaching out. We will reply to {form.email || "you"} soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setForm({ name: "", email: "", message: "" });
                    }}
                    className="text-orange-600 font-medium hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-stone-700 mb-1">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-stone-300 px-4 py-2.5 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-stone-700 mb-1">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-stone-300 px-4 py-2.5 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-stone-700 mb-1">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-stone-300 px-4 py-2.5 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none resize-y min-h-[120px]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-colors"
                  >
                    Send message
                  </button>
                  <p className="text-xs text-stone-500 text-center">
                    Demo only—form does not submit to a backend. Wire this to your email service or API when ready.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
