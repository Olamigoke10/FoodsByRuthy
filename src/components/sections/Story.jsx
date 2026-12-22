import React from "react";
import { Link } from "react-router-dom";
import table from "../../assets/imgs/table-wide.webp";

const Story = () => (
  <section className="grid bg-aubergine text-white lg:grid-cols-2">
    <img
      src={table}
      alt="A table covered with dishes: roast chicken, potatoes, couscous, salads and grilled vegetables"
      width="2000"
      height="1334"
      loading="lazy"
      className="h-80 w-full object-cover sm:h-[28rem] lg:order-2 lg:h-full lg:min-h-[42rem]"
    />
    <div className="flex flex-col justify-center px-[clamp(1.25rem,4vw,3.5rem)] py-16 lg:py-24 lg:pl-[max(clamp(1.25rem,4vw,3.5rem),calc((100vw-84rem)/2+3.5rem))] lg:pr-16">
      <h2 className="title-lg">It started in a small neighborhood kitchen</h2>
      <p className="mt-8 max-w-lg text-lg text-white/85">
        Ruthy Martinez opened FoodsByRuthy in 2010, cooking comfort food for locals from recipes passed down through
        her family. It quickly outgrew that first kitchen, and we still cook the same way: traditional recipes, with what&apos;s in season.
      </p>
      <p className="mt-8">
        <Link to="/about" className="text-link text-corn">
          Read our story
        </Link>
      </p>
    </div>
  </section>
);

export default Story;
