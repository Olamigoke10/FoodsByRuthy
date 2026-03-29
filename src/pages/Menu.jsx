import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Leaf, Sparkles } from "lucide-react";
import bGroundImg from "../assets/imgs/ruthyhero.jpg";

const CATEGORY_ORDER = ["starters", "mains", "desserts", "drinks"];

const CATEGORY_LABELS = {
  starters: "Starters & salads",
  mains: "Main courses",
  desserts: "Desserts",
  drinks: "Drinks & wine",
};

const menuItems = [
  {
    id: 1,
    name: "Classic Beef Burger",
    description: "Juicy beef patty with lettuce, tomato, onion, and our special sauce",
    price: 12.99,
    category: "mains",
    popular: true,
  },
  {
    id: 2,
    name: "Truffle Mushroom Pasta",
    description: "Creamy pasta with wild mushrooms and truffle oil",
    price: 16.5,
    category: "mains",
  },
  {
    id: 3,
    name: "Caesar Salad",
    description: "Crisp romaine with parmesan, croutons, and homemade Caesar dressing",
    price: 9.99,
    category: "starters",
  },
  {
    id: 4,
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with a molten center, served with vanilla ice cream",
    price: 8.5,
    category: "desserts",
    popular: true,
  },
  {
    id: 5,
    name: "Garlic Bread",
    description: "Toasted bread with garlic butter and fresh herbs",
    price: 5.99,
    category: "starters",
  },
  {
    id: 6,
    name: "Grilled Salmon",
    description: "Atlantic salmon with lemon butter sauce and seasonal vegetables",
    price: 18.99,
    category: "mains",
  },
  {
    id: 7,
    name: "Tiramisu",
    description: "Classic Italian dessert with coffee-soaked ladyfingers",
    price: 7.99,
    category: "desserts",
  },
  {
    id: 8,
    name: "Fresh Lemonade",
    description: "Homemade lemonade with a hint of mint",
    price: 4.5,
    category: "drinks",
  },
  {
    id: 9,
    name: "Red Wine",
    description: "House selection of premium red wine (glass)",
    price: 9.0,
    category: "drinks",
  },
  {
    id: 10,
    name: "Cheesecake",
    description: "New York style cheesecake with berry compote",
    price: 8.25,
    category: "desserts",
    popular: true,
  },
];

const categories = [
  { id: "all", name: "Full menu" },
  { id: "starters", name: "Starters" },
  { id: "mains", name: "Mains" },
  { id: "desserts", name: "Desserts" },
  { id: "drinks", name: "Drinks" },
];

function MenuCard({ item }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-stone-200/90 bg-white/95 p-5 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:border-amber-200/80 hover:shadow-lg md:p-6">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="font-display text-xl font-semibold leading-snug text-stone-900 md:text-2xl">
          {item.name}
        </h3>
        {item.popular && (
          <span className="shrink-0 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-white shadow-sm">
            Popular
          </span>
        )}
      </div>
      <p className="font-sans mb-5 flex-1 text-sm leading-relaxed text-stone-600 md:text-[0.95rem]">
        {item.description}
      </p>
      <div className="mt-auto flex items-end justify-between gap-3 border-t border-stone-100 pt-4">
        <span className="font-display text-2xl font-semibold tabular-nums text-amber-900">
          ${item.price.toFixed(2)}
        </span>
        <Link
          to="/contact"
          className="font-sans rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-amber-700 md:text-sm"
        >
          Inquire
        </Link>
      </div>
    </article>
  );
}

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return menuItems;
    return menuItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const groupedByCategory = useMemo(() => {
    const map = new Map();
    for (const cat of CATEGORY_ORDER) {
      const items = menuItems.filter((i) => i.category === cat);
      if (items.length) map.set(cat, items);
    }
    return map;
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden pt-[calc(5.5rem+env(safe-area-inset-top))] pb-20">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-scroll md:bg-fixed"
        style={{ backgroundImage: `url(${bGroundImg})` }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-stone-950/88 via-stone-900/82 to-stone-950/95" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 text-center md:mb-14">
          <p className="font-sans mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-amber-300/90">
            FoodsByRuthy
          </p>
          <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl md:text-6xl">
            The menu
          </h1>
          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          <p className="font-sans mx-auto mt-6 max-w-2xl text-base leading-relaxed text-stone-300 md:text-lg">
            Seasonal plates built from local ingredients. Ask your server about tonight&apos;s chef&apos;s picks and
            pairing suggestions.
          </p>
        </header>

        <div className="sticky top-[calc(4.5rem+env(safe-area-inset-top))] z-20 -mx-4 mb-10 border-y border-white/10 bg-stone-950/75 px-4 py-3 backdrop-blur-md sm:static sm:mx-0 sm:mb-12 sm:rounded-2xl sm:border sm:border-white/10 sm:bg-stone-950/40 sm:py-4">
          <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:overflow-visible [&::-webkit-scrollbar]:hidden">
            {categories.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`font-sans shrink-0 snap-center rounded-full px-4 py-2.5 text-sm font-medium transition sm:px-5 ${
                    active
                      ? "bg-amber-500 text-white shadow-md shadow-amber-900/30"
                      : "bg-white/10 text-stone-200 hover:bg-white/20"
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>

        {activeCategory === "all" ? (
          <div className="space-y-14 md:space-y-16">
            {CATEGORY_ORDER.map((cat) => {
              const items = groupedByCategory.get(cat);
              if (!items?.length) return null;
              return (
                <section key={cat} className="scroll-mt-28">
                  <div className="mb-6 flex flex-wrap items-end justify-between gap-2 border-b border-white/15 pb-4">
                    <h2 className="font-display text-2xl font-semibold text-white md:text-3xl">
                      {CATEGORY_LABELS[cat]}
                    </h2>
                    <span className="font-sans text-sm text-amber-200/80">{items.length} items</span>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
                    {items.map((item) => (
                      <MenuCard key={item.id} item={item} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <section>
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <h2 className="font-display text-2xl font-semibold text-white md:text-3xl">
                {CATEGORY_LABELS[activeCategory] ?? activeCategory}
              </h2>
              <span className="font-sans rounded-full bg-white/10 px-3 py-1 text-sm text-stone-200">
                {filteredItems.length} {filteredItems.length === 1 ? "dish" : "dishes"}
              </span>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {filteredItems.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        )}

        <aside className="font-sans mt-16 overflow-hidden rounded-2xl border border-amber-400/25 bg-gradient-to-br from-amber-950/50 to-stone-900/80 p-6 text-center shadow-xl backdrop-blur-sm md:p-10">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/20 text-amber-300">
            <Leaf className="h-6 w-6" aria-hidden />
          </div>
          <h3 className="font-display mb-2 text-2xl text-white md:text-3xl">Dietary needs & allergies</h3>
          <p className="mx-auto mb-8 max-w-xl text-stone-300">
            We&apos;re happy to adapt where we can—vegetarian, gluten-conscious, and allergy-aware options are available.
            Tell us when you book or when you arrive.
          </p>
          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-400"
            >
              Contact the kitchen
            </Link>
            <span className="inline-flex items-center justify-center gap-2 text-sm text-stone-400">
              <Sparkles className="h-4 w-4 text-amber-400/80" aria-hidden />
              Full wine list available in-house
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Menu;
