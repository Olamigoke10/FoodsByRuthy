import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const TITLES = {
  "/": "FoodsByRuthy | Seasonal cooking in Riverside",
  "/menu": "Menu | FoodsByRuthy",
  "/about": "Our story | FoodsByRuthy",
  "/gallery": "Gallery | FoodsByRuthy",
  "/contact": "Contact | FoodsByRuthy",
  "/reservations": "Reserve a table | FoodsByRuthy",
};

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = TITLES[pathname] ?? "Page not found | FoodsByRuthy";
  }, [pathname]);

  return null;
}
