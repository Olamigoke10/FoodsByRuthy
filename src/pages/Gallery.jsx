import React from "react";
import { motion as Motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import bGroundImg from "../assets/imgs/ruthyhero.jpg";

const photos = [
  { src: bGroundImg, alt: "Dining room atmosphere", caption: "Warm dining room" },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    alt: "Plated dish",
    caption: "Chef's seasonal plates",
    external: true,
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    alt: "Fine dining table",
    caption: "Evenings at Ruthy's",
    external: true,
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
    alt: "Fresh ingredients",
    caption: "Local ingredients",
    external: true,
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    alt: "Restaurant interior",
    caption: "Gather with friends",
    external: true,
  },
  {
    src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80",
    alt: "Dessert",
    caption: "House desserts",
    external: true,
  },
];

const Gallery = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 bg-stone-100">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-3">Gallery</h1>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            A glimpse of the space, the food, and the moments we love to share.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {photos.map((photo, i) => (
            <Motion.figure
              key={photo.caption}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-2xl shadow-md bg-stone-200 aspect-[4/3]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading={photo.external ? "lazy" : "eager"}
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent pt-12 pb-4 px-4">
                <span className="text-white font-medium">{photo.caption}</span>
              </figcaption>
            </Motion.figure>
          ))}
        </div>

        <div className="mt-14 text-center">
          <NavLink
            to="/reservations"
            className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-colors shadow-md"
          >
            Plan your visit
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
