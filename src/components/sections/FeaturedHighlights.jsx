import React from "react";
import { motion as Motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { MapPin, Clock, Sparkles } from "lucide-react";

const items = [
  {
    icon: Clock,
    title: "Hours",
    lines: ["Tue–Sun 11am–10pm", "Monday closed"],
  },
  {
    icon: MapPin,
    title: "Where to find us",
    lines: ["142 Oak Street", "Riverside, CA"],
  },
  {
    icon: Sparkles,
    title: "Tonight",
    lines: ["Chef's seasonal specials", "Ask your server"],
  },
];

const FeaturedHighlights = () => {
  return (
    <section className="relative bg-stone-900 text-stone-100 py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <Motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-3xl md:text-4xl font-bold text-white mb-3"
          >
            Why visit us
          </Motion.h2>
          <p className="text-stone-400 max-w-2xl mx-auto text-lg">
            Thoughtful cooking, local ingredients, and a welcoming room for every occasion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
            <Motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-2xl bg-stone-800/80 border border-stone-700/80 p-6 text-center hover:border-orange-500/40 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-orange-500/20 text-orange-400 mb-4">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-white text-lg mb-2">{item.title}</h3>
              {item.lines.map((line) => (
                <p key={line} className="text-stone-400 text-sm">
                  {line}
                </p>
              ))}
            </Motion.div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <NavLink
            to="/reservations"
            className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-colors shadow-lg hover:shadow-xl"
          >
            Book a table
          </NavLink>
          <NavLink
            to="/menu"
            className="inline-flex items-center justify-center px-8 py-3 rounded-lg border-2 border-stone-500 text-stone-200 font-semibold hover:bg-stone-800 transition-colors"
          >
            See the menu
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default FeaturedHighlights;
