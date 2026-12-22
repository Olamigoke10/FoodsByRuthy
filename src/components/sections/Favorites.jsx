import React from "react";
import { Link } from "react-router-dom";
import vegetables from "../../assets/imgs/dish-vegetables.webp";
import { MENU_ITEMS } from "../../data/menu";

const Favorites = () => (
  <section className="relative overflow-clip bg-white py-20 md:py-28">
    {/* The plate is cropped flat on its left side, so it always sits against the screen edge. */}
    <img
      src={vegetables}
      alt="Carrots, sweetcorn, green beans and cauliflower on a black plate"
      width="1000"
      height="1100"
      loading="lazy"
      className="mb-12 w-[82%] max-w-md drop-shadow-[1rem_1.4rem_0_#ffc93c] lg:absolute lg:left-0 lg:top-1/2 lg:mb-0 lg:w-[40vw] lg:max-w-[40rem] lg:-translate-y-1/2"
    />
    <div className="wrap">
      <div className="lg:ml-[46%]">
        <h2 className="title-lg">What everyone orders</h2>
        <ul className="mt-10 border-t-2 border-aubergine">
          {MENU_ITEMS.filter((i) => i.popular).map((item) => (
            <li key={item.id} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-b-2 border-aubergine py-6">
              <h3 className="text-3xl leading-none md:text-4xl md:leading-none">{item.name}</h3>
              <p className="font-display text-3xl font-extrabold leading-none text-flame md:text-4xl md:leading-none">
                ${item.price.toFixed(2)}
              </p>
              <p className="mt-2 max-w-md text-aubergine-soft">{item.description}</p>
            </li>
          ))}
        </ul>
        <Link to="/menu" className="btn btn-dark mt-9">
          See the full menu
        </Link>
      </div>
    </div>
  </section>
);

export default Favorites;
