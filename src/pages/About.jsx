import React from "react";
import { Link } from "react-router-dom";
import vegetables from "../assets/imgs/dish-vegetables.webp";
import potatoes from "../assets/imgs/photo-potatoes.webp";
import PageHead from "../components/common/PageHead";

const PHILOSOPHY = [
  {
    title: "Farm to table",
    text: "We work with local farmers and producers for seasonal ingredients: better flavor and a smaller footprint.",
  },
  {
    title: "Made with care",
    text: "Traditional recipes and techniques, refined over generations and plated with attention to every detail.",
  },
  {
    title: "Community first",
    text: "A place for birthdays, date nights, and quiet Tuesdays. Everyone leaves feeling like a regular.",
  },
];

const TEAM = [
  {
    name: "Ruthy Martinez",
    role: "Founder and executive chef",
    bio: "The heart and soul behind our recipes, with over 30 years of culinary experience.",
  },
  {
    name: "Marcus Johnson",
    role: "Head chef",
    bio: "Brings innovation to traditional dishes with modern technique and respect for the classics.",
  },
  {
    name: "Elena Rodriguez",
    role: "Pastry chef",
    bio: "Desserts that complement every course: seasonal, playful, and never an afterthought.",
  },
  {
    name: "David Kim",
    role: "Restaurant manager",
    bio: "Makes sure every guest feels welcome from the first hello to the last bite.",
  },
];

const About = () => (
  <>
    <PageHead
      title="Our story"
      art={
        // Mirrored so the plate's flat side meets the right edge of the screen.
        <img
          src={vegetables}
          alt=""
          className="absolute -bottom-12 z-20 w-36 -scale-x-100 drop-shadow-[-0.9rem_1.3rem_0_rgb(43_16_36/0.28)] right-[calc((100%-100vw)/2)] md:-bottom-28 md:w-[30vw] md:max-w-[30rem]"
        />
      }
    >
      From a family kitchen to your table, since 2010.
    </PageHead>

    <section className="wrap grid gap-10 pb-20 pt-24 md:pb-28 md:pt-40 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
      <h2 className="title-lg">How it all began</h2>
      <div className="max-w-2xl space-y-6 text-lg">
        <p className="text-2xl font-semibold leading-snug">
          FoodsByRuthy began in 2010, when Ruthy Martinez turned her lifelong passion for cooking into a small
          neighborhood eatery.
        </p>
        <p>
          What started as a humble kitchen serving comfort food to locals quickly grew into a beloved culinary
          destination. Ruthy&apos;s recipes were passed down through generations, with each dish telling a story of
          family traditions, cultural heritage, and the simple joy of sharing a meal with loved ones.
        </p>
        <p>
          Today, we honor that vision by blending traditional techniques with modern creativity, always with the
          freshest locally sourced ingredients we can find.
        </p>
      </div>
    </section>

    <section className="grid bg-aubergine text-white lg:grid-cols-2">
      <img
        src={potatoes}
        alt="Roast potatoes with olives and sausage in a cast-iron pan"
        width="1200"
        height="645"
        loading="lazy"
        className="h-72 w-full object-cover sm:h-96 lg:h-full"
      />
      <div className="px-[clamp(1.25rem,4vw,3.5rem)] py-16 lg:px-16 lg:py-24">
        <h2 className="title-lg">What we care about</h2>
        <dl className="mt-10 space-y-8">
          {PHILOSOPHY.map(({ title, text }) => (
            <div key={title}>
              <dt className="font-display text-3xl font-extrabold leading-none tracking-tight text-corn">{title}</dt>
              <dd className="mt-2 max-w-lg text-white/85">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section className="wrap py-20 md:py-28">
      <h2 className="title-lg">Who you’ll meet</h2>
      <ul className="mt-12 border-t-2 border-aubergine">
        {TEAM.map(({ name, role, bio }) => (
          <li
            key={name}
            className="grid gap-x-10 gap-y-2 border-b-2 border-aubergine py-7 md:grid-cols-[1.3fr_1fr_1.4fr] md:items-baseline"
          >
            <h3 className="text-4xl md:text-5xl">{name}</h3>
            <p className="font-bold text-flame">{role}</p>
            <p className="text-aubergine-soft">{bio}</p>
          </li>
        ))}
      </ul>
    </section>

    <section className="bg-corn py-16 md:py-24">
      <div className="wrap flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="title-lg max-w-3xl">Come and eat with us</h2>
        <div className="flex flex-wrap gap-3">
          <Link to="/reservations" className="btn btn-dark">
            Reserve a table
          </Link>
          <Link to="/menu" className="btn btn-line">
            See the menu
          </Link>
        </div>
      </div>
    </section>
  </>
);

export default About;
