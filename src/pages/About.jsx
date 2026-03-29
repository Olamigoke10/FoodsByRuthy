import React from "react";
import { Link } from "react-router-dom";
import bGroundImg from "../assets/imgs/ruthyhero.jpg";
import { Users, Heart, Sprout, Utensils, Award, ArrowRight } from "lucide-react";

const philosophy = [
  {
    icon: Sprout,
    title: "Farm-to-table",
    text: "We work with local farmers and producers for seasonal ingredients—better flavor and a smaller footprint.",
  },
  {
    icon: Heart,
    title: "Made with care",
    text: "Traditional recipes and techniques, refined over generations and plated with attention to every detail.",
  },
  {
    icon: Users,
    title: "Community first",
    text: "A place for birthdays, date nights, and quiet Tuesdays—everyone leaves feeling like a regular.",
  },
];

const team = [
  {
    name: "Ruthy Martinez",
    role: "Founder & Executive Chef",
    icon: Users,
    bio: "The heart and soul behind our recipes, with over 30 years of culinary experience.",
  },
  {
    name: "Marcus Johnson",
    role: "Head Chef",
    icon: Utensils,
    bio: "Brings innovation to traditional dishes with modern technique and respect for the classics.",
  },
  {
    name: "Elena Rodriguez",
    role: "Pastry Chef",
    icon: Award,
    bio: "Desserts that complement every course—seasonal, playful, and never an afterthought.",
  },
  {
    name: "David Kim",
    role: "Restaurant Manager",
    icon: Users,
    bio: "Makes sure every guest feels welcome from the first hello to the last bite.",
  },
];

const About = () => {
  return (
    <div className="relative min-h-screen overflow-hidden pb-20">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-scroll md:bg-fixed"
        style={{ backgroundImage: `url(${bGroundImg})` }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-stone-950/92 via-stone-900/88 to-stone-950" />

      <div className="relative z-10">
        <header className="mb-0 px-4 pb-16 pt-[calc(6rem+env(safe-area-inset-top))] text-center sm:pb-20 sm:pt-[calc(7rem+env(safe-area-inset-top))] lg:pb-24">
          <p className="font-sans mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-amber-300/90">
            FoodsByRuthy
          </p>
          <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl md:text-6xl">Our story</h1>
          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          <p className="font-sans mx-auto mt-6 max-w-2xl text-base leading-relaxed text-stone-300 md:text-lg">
            From a family kitchen to your table—flavor, passion, and tradition since 2010.
          </p>
        </header>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 grid grid-cols-2 gap-3 sm:mx-auto sm:max-w-xl sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-center backdrop-blur-sm">
              <p className="font-display text-2xl font-semibold text-white md:text-3xl">2010</p>
              <p className="font-sans mt-1 text-xs text-stone-400">Year we opened</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-center backdrop-blur-sm">
              <p className="font-display text-2xl font-semibold text-white md:text-3xl">15+</p>
              <p className="font-sans mt-1 text-xs text-stone-400">Years serving</p>
            </div>
            <div className="col-span-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-center backdrop-blur-sm sm:col-span-1">
              <p className="font-display text-2xl font-semibold text-white md:text-3xl">Local</p>
              <p className="font-sans mt-1 text-xs text-stone-400">Farm partners</p>
            </div>
          </div>

          <section className="mb-16 rounded-2xl border border-stone-200/80 bg-white/95 p-6 shadow-xl backdrop-blur-sm sm:p-10 md:mb-20">
            <h2 className="font-display mb-8 text-center text-3xl font-semibold text-stone-900 md:text-4xl">
              How it all began
            </h2>
            <div className="grid gap-10 md:grid-cols-2 md:items-start md:gap-12">
              <div className="font-sans space-y-5 text-base leading-relaxed text-stone-700 md:text-lg">
                <p>
                  FoodsByRuthy began in 2010 when Ruthy Martinez turned her lifelong passion for cooking into a small
                  neighborhood eatery. What started as a humble kitchen serving comfort food to locals quickly grew into
                  a beloved culinary destination.
                </p>
                <p>
                  Ruthy&apos;s recipes were passed down through generations, with each dish telling a story of family
                  traditions, cultural heritage, and the simple joy of sharing a meal with loved ones.
                </p>
                <p className="text-stone-600">
                  Today, we honor that vision by blending traditional techniques with modern creativity—always with the
                  freshest locally sourced ingredients we can find.
                </p>
              </div>
              <aside className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 to-orange-50/80 p-6 shadow-inner md:p-8">
                <h3 className="font-display text-xl font-semibold text-stone-900 md:text-2xl">Our commitment</h3>
                <p className="font-sans mt-3 text-stone-700">
                  Quality, community, and authentic flavor—unchanged since day one. We&apos;d love for you to become part
                  of our story.
                </p>
                <ul className="font-sans mt-6 space-y-3 text-stone-800">
                  <li className="flex gap-3">
                    <Heart className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
                    <span>Family recipes passed down for generations</span>
                  </li>
                  <li className="flex gap-3">
                    <Sprout className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
                    <span>Locally sourced, seasonal ingredients</span>
                  </li>
                  <li className="flex gap-3">
                    <Users className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
                    <span>A welcoming table for everyone</span>
                  </li>
                </ul>
              </aside>
            </div>
          </section>

          <section className="mb-16 md:mb-20">
            <div className="mb-10 text-center md:mb-12">
              <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">Our philosophy</h2>
              <p className="font-sans mx-auto mt-4 max-w-2xl text-stone-300">
                Great food is more than nourishment—it&apos;s memory, connection, and celebration.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-3 md:gap-6">
              {philosophy.map((item) => { const Icon = item.icon;
                return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-stone-900/75 p-6 text-center shadow-lg backdrop-blur-md md:p-8"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/20 text-amber-300">
                    <Icon className="h-7 w-7" aria-hidden />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
                  <p className="font-sans mt-3 text-sm leading-relaxed text-stone-400 md:text-base">{item.text}</p>
                </div>
                );
              })}
            </div>
          </section>

          <section className="mb-16 md:mb-20">
            <h2 className="font-display mb-10 text-center text-3xl font-semibold text-white md:mb-12 md:text-4xl">
              Meet the team
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member) => { const Icon = member.icon;
                return (
                <article
                  key={member.name}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-white/95 p-6 text-center shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  <div className="mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-amber-100 to-orange-100 ring-4 ring-amber-200/50 transition group-hover:ring-amber-300/80">
                    <Icon className="h-12 w-12 text-amber-600" aria-hidden />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-stone-900">{member.name}</h3>
                  <p className="font-sans mt-1 text-sm font-medium text-amber-700">{member.role}</p>
                  <p className="font-sans mt-4 flex-1 text-sm leading-relaxed text-stone-600">{member.bio}</p>
                </article>
                );
              })}
            </div>
          </section>

          <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-stone-900 via-stone-900 to-amber-950 px-6 py-12 text-center shadow-2xl sm:px-10 md:py-14">
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl md:text-4xl">
              Experience FoodsByRuthy
            </h2>
            <p className="font-sans mx-auto mt-4 max-w-2xl text-stone-300">
              Join us for a meal and see why we&apos;ve been a neighborhood favorite for over a decade.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link
                to="/reservations"
                className="font-sans inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-8 py-3.5 text-sm font-semibold text-stone-950 shadow-lg transition hover:bg-amber-400"
              >
                Reserve a table
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/menu"
                className="font-sans inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                View the menu
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
