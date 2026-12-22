import React from "react";
import { motion as Motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * A round dish seen from above. It turns slowly as the page scrolls; the shadow
 * sits on the still wrapper so the light always falls from the same side.
 */
const Dish = ({ src, className = "", turn = 90 }) => {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, [0, 1400], [0, reduced ? 0 : turn]);

  return (
    <div
      aria-hidden
      className={`pointer-events-none rounded-full shadow-[0.9rem_1.3rem_0_rgb(43_16_36/0.28)] ${className}`}
    >
      <Motion.img src={src} alt="" style={{ rotate }} className="block w-full" />
    </div>
  );
};

export default Dish;
