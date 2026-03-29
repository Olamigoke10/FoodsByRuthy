import heroImg from "../../assets/imgs/ruthyhero.jpg";
import React from "react";
import { NavLink } from "react-router-dom";

const Hero = () => {
  return (
    <div className="relative min-h-dvh">
      {/* bg-scroll on small screens avoids jank; fixed attachment on md+ */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-scroll md:bg-fixed"
        style={{ backgroundImage: `url(${heroImg})` }}
      />
      
      {/* Lighter overlay to enhance contrast without making too dark */}
      <div className="absolute inset-0 bg-black/20 z-0" />
      
      {/* Hero Content - Enhanced contrast */}
      <div className="relative z-10 flex min-h-dvh flex-col justify-center px-4 pb-28 pt-[calc(5rem+env(safe-area-inset-top))] text-center sm:pb-24 sm:pt-20 md:pt-24">
        <div className="mx-auto flex h-full max-w-4xl flex-col justify-center">
          <h1 className="mb-2 text-3xl font-bold text-white drop-shadow-[0_0_8px_rgba(0,0,0,0.8)] sm:text-5xl md:text-6xl">
            Ruthy's Foods
          </h1>
          <p className="mb-4 text-base text-orange-300 drop-shadow-md sm:mb-6 sm:text-xl md:text-2xl">
            Authentic Flavors • Farm-to-Table Freshness
          </p>
          <p className="mx-auto mb-8 max-w-2xl rounded-lg px-2 py-2 text-base text-gray-100 sm:text-lg md:text-xl">
            Serving locally-sourced, seasonal ingredients with passion since 2010
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <NavLink
              to="/menu"
              className="rounded-lg bg-white px-6 py-3 text-center text-base font-medium text-gray-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-gray-100 hover:shadow-xl sm:text-lg"
            >
              View Our Menu
            </NavLink>
            <NavLink
              to="/reservations"
              className="rounded-lg bg-orange-500 px-6 py-3 text-center text-base font-medium text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-xl sm:text-lg"
            >
              Book a Table
            </NavLink>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - More visible */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 sm:bottom-8">
        <div className="animate-bounce w-6 h-10 border-2 border-orange-300 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-orange-300 rounded-full mt-2" />
        </div>
      </div>
    </div>
  );
};

export default Hero;