import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import tableWide from "../assets/imgs/table-wide.webp";
import potatoes from "../assets/imgs/photo-potatoes.webp";
import couscous from "../assets/imgs/photo-couscous.webp";
import broccoli from "../assets/imgs/photo-broccoli.webp";
import peppers from "../assets/imgs/photo-peppers.webp";
import lemonade from "../assets/imgs/photo-lemonade.webp";
import sauce from "../assets/imgs/dish-sauce.webp";
import Dish from "../components/common/Dish";
import PageHead from "../components/common/PageHead";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "food", label: "Food and drink" },
  { id: "space", label: "The room" },
  { id: "moments", label: "Moments" },
];

const unsplash = (id) => `https://images.unsplash.com/${id}?w=1200&q=80`;

const PHOTOS = [
  { id: "spread", src: tableWide, caption: "The full table", alt: "A table covered with roast chicken, potatoes, couscous and salads", tag: "food", size: [2000, 1334] },
  { id: "couscous", src: couscous, caption: "Couscous with peas and carrot", alt: "A bowl of couscous with peas and carrot", tag: "food", size: [800, 1180] },
  { id: "interior", src: unsplash("photo-1517248135467-4c7edcad34c4"), caption: "Gather around the table", alt: "Restaurant interior", tag: "space", size: [1200, 800] },
  { id: "lemonade", src: lemonade, caption: "Lemon and mint", alt: "A glass jug of water with lemon and mint beside a wooden board", tag: "food", size: [1200, 1065] },
  { id: "broccoli", src: broccoli, caption: "Chicken and broccoli", alt: "Sliced chicken with broccoli and cherry tomatoes in a black pan", tag: "food", size: [900, 1146] },
  { id: "plate", src: unsplash("photo-1504674900247-0877df9cc836"), caption: "Seasonal plates", alt: "Seasonal plated dish", tag: "food", size: [1200, 800] },
  { id: "potatoes", src: potatoes, caption: "Roast potatoes with olives", alt: "Roast potatoes with olives and sausage in a cast-iron pan", tag: "food", size: [1200, 645] },
  { id: "peppers", src: peppers, caption: "Grilled peppers", alt: "Red and yellow grilled peppers on a black plate", tag: "food", size: [800, 1805] },
  { id: "table", src: unsplash("photo-1414235077428-338989a2e8c0"), caption: "Evenings with friends", alt: "Table set for dinner", tag: "moments", size: [1200, 800] },
];

const Lightbox = ({ photos, index, setIndex }) => {
  const ref = useRef(null);
  const photo = photos[index];
  const step = (n) => setIndex((index + n + photos.length) % photos.length);

  useEffect(() => {
    ref.current.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const control = "grid size-12 place-items-center rounded-full bg-white text-aubergine transition-colors hover:bg-corn";

  return (
    <dialog
      ref={ref}
      aria-label={photo.caption}
      onClose={() => setIndex(null)}
      onClick={(e) => e.target === e.currentTarget && ref.current.close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-aubergine text-white"
    >
      <div className="flex h-full flex-col gap-4 p-4 md:p-8">
        <img src={photo.src} alt={photo.alt} className="min-h-0 flex-1 object-contain" />
        <div className="flex items-center gap-3">
          <p className="mr-auto font-display text-2xl font-extrabold leading-none md:text-3xl">{photo.caption}</p>
          {photos.length > 1 && (
            <>
              <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={control}>
                <ChevronLeft />
              </button>
              <button type="button" aria-label="Next photo" onClick={() => step(1)} className={control}>
                <ChevronRight />
              </button>
            </>
          )}
          <button type="button" aria-label="Close" onClick={() => ref.current.close()} className={control}>
            <X />
          </button>
        </div>
      </div>
    </dialog>
  );
};

const Gallery = () => {
  const [filter, setFilter] = useState("all");
  const [index, setIndex] = useState(null);
  const [failed, setFailed] = useState([]);
  const photos = PHOTOS.filter((p) => (filter === "all" || p.tag === filter) && !failed.includes(p.id));

  return (
    <>
      <PageHead
        title="Gallery"
        art={
          <Dish
            src={sauce}
            className="absolute -bottom-8 right-4 z-20 w-28 md:-bottom-20 md:right-[8%] md:w-72"
          />
        }
      >
        The room, the plates, and the tables that make every dinner feel like home.
      </PageHead>

      <div className="wrap pb-20 pt-12 md:pb-28 md:pt-14">
        <div role="group" aria-label="Filter photos" className="-ml-1 mb-8 flex flex-wrap gap-1 md:max-w-[60%]">
          {FILTERS.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className="pill">
              {label}
            </button>
          ))}
        </div>

        <div className="gap-5 sm:columns-2 lg:columns-3">
          {photos.map((photo, i) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setIndex(i)}
              className="group mb-7 block w-full break-inside-avoid text-left"
            >
              <span className="block overflow-hidden rounded-xl bg-corn-soft">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.size[0]}
                  height={photo.size[1]}
                  loading={i > 2 ? "lazy" : "eager"}
                  onError={() => setFailed((f) => [...f, photo.id])}
                  className="h-auto max-h-[40rem] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </span>
              <span className="mt-2.5 block font-bold">{photo.caption}</span>
            </button>
          ))}
        </div>
        {photos.length === 0 && <p>No photos here yet. Try “All”.</p>}
      </div>

      <section className="bg-aubergine py-16 text-white md:py-24">
        <div className="wrap">
          <div className="grid gap-10 md:grid-cols-3">
            {[
              ["Private events", "Host celebrations in our dining room. Ask us about the guest list."],
              ["Chef’s table", "Limited seats on Friday nights. Mention it when you book."],
              ["Share your night", "Tag us when you visit. We love seeing your photos."],
            ].map(([title, text]) => (
              <div key={title}>
                <h2 className="title-md text-corn">{title}</h2>
                <p className="mt-3 max-w-xs text-white/85">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link to="/reservations" className="btn btn-corn">
              Plan your visit
            </Link>
            <Link to="/contact" className="btn btn-line">
              Ask a question
            </Link>
          </div>
        </div>
      </section>

      {index !== null && <Lightbox photos={photos} index={index} setIndex={setIndex} />}
    </>
  );
};

export default Gallery;
