import React from "react";
import { Link } from "react-router-dom";
import sauce from "../assets/imgs/dish-sauce.webp";
import Dish from "../components/common/Dish";

const NotFound = () => (
  <section className="overflow-clip bg-flame text-white">
    <div className="wrap relative flex min-h-[calc(100svh-4.75rem)] flex-col items-start justify-center py-16">
      <h1 className="title-xl">Not on the menu</h1>
      <p className="mt-7 max-w-md text-xl font-medium">We couldn&apos;t find that page.</p>
      <Link to="/" className="btn btn-corn mt-8">
        Back to the home page
      </Link>
      <Dish src={sauce} className="absolute -bottom-16 right-0 w-48 md:w-80" />
    </div>
  </section>
);

export default NotFound;
