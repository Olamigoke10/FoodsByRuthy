import React, { useState } from "react";
import { motion as Motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { Camera, UtensilsCrossed, Sparkles } from "lucide-react";
import bGroundImg from "../assets/imgs/ruthyhero.jpg";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "space", label: "The room" },
  { id: "food", label: "Food & drink" },
  { id: "moments", label: "Moments" },
];

const photos = [
  {
    id: "dining",
    src: bGroundImg,
    alt: "Warm dining room at FoodsByRuthy",
    caption: "Our dining room",
    tag: "space",
    aspect: "aspect-[4/5] md:aspect-[3/4]",
  },
  {
    id: "plate",
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80",
    alt: "Seasonal plated dish",
    caption: "Seasonal plates",
    tag: "food",
    external: true,
    aspect: "aspect-square md:aspect-[5/4]",
  },
  {
    id: "table",
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80",
    alt: "Fine dining table setting",
    caption: "Evenings with friends",
    tag: "moments",
    external: true,
    aspect: "aspect-[4/3]",
  },
  {
    id: "produce",
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900&q=80",
    alt: "Fresh ingredients",
    caption: "From local farms",
    tag: "food",
    external: true,
    aspect: "aspect-[3/4]",
  },
  {
    id: "interior",
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80",
    alt: "Restaurant interior",
    caption: "Gather around the table",
    tag: "space",
    external: true,
    aspect: "aspect-[4/5]",
  },
  {
    id: "dessert",
    src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=900&q=80",
    alt: "House dessert",
    caption: "Sweet finishes",
    tag: "food",
    external: true,
    aspect: "aspect-square",
  },
];

const Gallery = () => {
  const [filter, setFilter] = useState("all");

  const visible = photos.filter((p) => filter === "all" || p.tag === filter);

  return (
    <div className="relative min-h-screen overflow-hidden pb-20 pt-[calc(5.5rem+env(safe-area-inset-top))]">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-scroll md:bg-fixed"
        style={{ backgroundImage: `url(${bGroundImg})` }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-stone-950/90 via-stone-900/88 to-stone-950" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 text-center md:mb-12">
          <p className="font-sans mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-amber-300/90">
            FoodsByRuthy
          </p>
          <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl md:text-6xl">Gallery</h1>
          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          <p className="font-sans mx-auto mt-6 max-w-2xl text-base leading-relaxed text-stone-300 md:text-lg">
            The room, the plates, and the people who make every dinner feel like home.
          </p>
        </header>

        <div className="mb-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`font-sans rounded-full px-4 py-2 text-sm font-medium transition sm:px-5 ${
                  active
                    ? "bg-amber-500 text-stone-950 shadow-md shadow-amber-900/40"
                    : "bg-white/10 text-stone-200 hover:bg-white/20"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 lg:gap-6 [&>figure]:mb-5 lg:[&>figure]:mb-6">
          {visible.map((photo, i) => (
            <Motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.06, 0.36) }}
              className={`group relative break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-stone-800/40 shadow-xl ring-1 ring-white/5 ${photo.aspect}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                loading={photo.external ? "lazy" : "eager"}
                decoding="async"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90 transition group-hover:opacity-100" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <span className="font-sans mb-1 inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-amber-200/95">
                  {photo.tag === "space" && "The room"}
                  {photo.tag === "food" && "Food & drink"}
                  {photo.tag === "moments" && "Moments"}
                </span>
                <p className="font-display mt-2 text-lg font-semibold text-white md:text-xl">{photo.caption}</p>
              </figcaption>
            </Motion.figure>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="font-sans text-center text-stone-400">Nothing in this category yet—try &quot;All.&quot;</p>
        )}

        <aside className="font-sans mt-16 grid gap-4 rounded-2xl border border-amber-400/20 bg-gradient-to-br from-amber-950/40 to-stone-900/60 p-6 shadow-xl backdrop-blur-sm sm:grid-cols-2 sm:p-8 lg:grid-cols-3">
          <div className="flex gap-3 text-stone-200">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-amber-300">
              <Camera className="h-5 w-5" aria-hidden />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Private events</p>
              <p className="mt-1 text-sm text-stone-400">Host celebrations in our dining room—ask about the guest list.</p>
            </div>
          </div>
          <div className="flex gap-3 text-stone-200">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-amber-300">
              <UtensilsCrossed className="h-5 w-5" aria-hidden />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Chef&apos;s table</p>
              <p className="mt-1 text-sm text-stone-400">Limited seats on Friday nights. Mention it when you book.</p>
            </div>
          </div>
          <div className="flex gap-3 text-stone-200 sm:col-span-2 lg:col-span-1">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-amber-300">
              <Sparkles className="h-5 w-5" aria-hidden />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Share your night</p>
              <p className="mt-1 text-sm text-stone-400">Tag us when you visit—we love seeing your photos.</p>
            </div>
          </div>
        </aside>

        <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
          <NavLink
            to="/reservations"
            className="font-sans inline-flex items-center justify-center rounded-full bg-amber-500 px-8 py-3.5 text-sm font-semibold text-stone-950 shadow-lg transition hover:bg-amber-400"
          >
            Plan your visit
          </NavLink>
          <NavLink
            to="/contact"
            className="font-sans inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
          >
            Ask a question
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
