import React, { useState } from "react";
import { Link } from "react-router-dom";
import aubergine from "../assets/imgs/dish-aubergine.webp";
import slaw from "../assets/imgs/dish-slaw.webp";
import Dish from "../components/common/Dish";
import PageHead from "../components/common/PageHead";
import { CATEGORIES, MENU_ITEMS } from "../data/menu";

const FILTERS = [{ id: "all", label: "Full menu" }, ...CATEGORIES];

const Menu = () => {
  const [active, setActive] = useState("all");
  const shown = CATEGORIES.filter((c) => active === "all" || c.id === active);

  return (
    <>
      <PageHead
        title="Menu"
        art={
          <>
            <Dish src={slaw} className="absolute bottom-6 right-4 z-20 w-28 md:-bottom-24 md:right-[6%] md:w-80" />
            <Dish
              src={aubergine}
              turn={-80}
              className="absolute right-[34%] top-8 hidden w-48 lg:block"
            />
          </>
        }
      >
        Seasonal plates built from local ingredients. Ask your server about tonight&apos;s chef&apos;s picks and
        pairings.
      </PageHead>

      <div className="sticky top-[calc(4.75rem+env(safe-area-inset-top))] z-10 bg-white">
        <div className="wrap">
          <div
            role="group"
            aria-label="Filter the menu"
            className="-mx-5 flex gap-1 overflow-x-auto px-5 py-3 [scrollbar-width:none] md:-ml-5 md:pl-0"
          >
            {FILTERS.map(({ id, label }) => (
              <button key={id} type="button" aria-pressed={active === id} onClick={() => setActive(id)} className="pill">
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap pb-20 pt-6 md:pb-28 md:pt-12">
        {shown.map((cat) => (
          <section
            key={cat.id}
            className="grid gap-x-12 gap-y-6 border-t-2 border-aubergine py-10 md:py-14 lg:grid-cols-[1fr_2fr]"
          >
            <h2 className="title-lg">{cat.title}</h2>
            <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {MENU_ITEMS.filter((i) => i.category === cat.id).map((item) => (
                <li key={item.id}>
                  <div className="flex items-baseline justify-between gap-5">
                    <h3 className="text-[1.75rem] leading-none">{item.name}</h3>
                    <p className="font-display text-[1.75rem] font-extrabold leading-none text-flame">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <p className="mt-2 max-w-sm text-aubergine-soft">{item.description}</p>
                  {item.popular && (
                    <p className="mt-3 inline-block rounded-full bg-corn px-3 py-0.5 text-[0.9375rem] font-bold">
                      Popular
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="bg-corn py-16 md:py-24">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <h2 className="title-lg">Allergies and dietary needs</h2>
          <div>
            <p className="max-w-xl text-lg">
              Vegetarian, gluten-conscious and allergy-aware options are available, and we&apos;re happy to adapt where
              we can. Tell us when you book or when you arrive. The full wine list is available in-house.
            </p>
            <Link to="/contact" className="btn btn-dark mt-7">
              Contact the kitchen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Menu;
