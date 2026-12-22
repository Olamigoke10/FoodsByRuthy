import React from "react";
import Hero from "../components/sections/Hero";
import VisitStrip from "../components/sections/VisitStrip";
import Favorites from "../components/sections/Favorites";
import Story from "../components/sections/Story";
import QuickBook from "../components/sections/QuickBook";

const Home = () => (
  <>
    <Hero />
    <VisitStrip />
    <Favorites />
    <Story />
    <QuickBook />
  </>
);

export default Home;
