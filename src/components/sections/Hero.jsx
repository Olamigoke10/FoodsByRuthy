import React from "react";
import { Link } from "react-router-dom";
import chicken from "../../assets/imgs/dish-chicken.webp";
import slaw from "../../assets/imgs/dish-slaw.webp";
import sauce from "../../assets/imgs/dish-sauce.webp";
import Dish from "../common/Dish";

const Hero = () => (
  <section className="relative overflow-clip bg-flame text-white">
    <div className="wrap relative grid lg:min-h-[min(calc(100svh-4.75rem-6rem),52rem)] lg:grid-cols-[1.05fr_1fr]">
      <div className="relative z-10 pt-8 sm:pt-12 lg:self-center lg:py-16">
        <h1 className="title-xl">
          Ruthy’s
          <br />
          Foods
        </h1>
        <p className="mt-7 max-w-[27rem] text-lg font-medium leading-snug md:text-xl">
          Authentic flavors and farm-to-table freshness. We&apos;ve been cooking with locally sourced, seasonal
          ingredients since 2010.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/reservations" className="btn btn-corn">
            Reserve a table
          </Link>
          <Link to="/menu" className="btn btn-line">
            See the menu
          </Link>
        </div>
      </div>

      <div className="relative -mt-4 h-[25rem] sm:h-[34rem] lg:mt-0 lg:h-auto">
        <img
          src={chicken}
          alt="Roast chicken with tomatoes and basil in a black baking dish, seen from above"
          width="1258"
          height="1400"
          fetchPriority="high"
          className="absolute left-[14%] top-6 w-[min(100%,34rem)] max-w-none drop-shadow-[1.5rem_2rem_0_rgb(43_16_36/0.28)] lg:left-[4%] lg:top-3 lg:w-[clamp(34rem,48vw,49rem)]"
        />
        <Dish src={slaw} className="absolute -right-10 -top-14 w-36 sm:w-52 lg:-right-20 lg:top-10 lg:w-56" />
        <Dish
          src={sauce}
          turn={-70}
          className="absolute -left-6 bottom-6 w-28 sm:w-40 lg:-left-14 lg:bottom-8 lg:w-40"
        />
      </div>
    </div>
  </section>
);

export default Hero;
