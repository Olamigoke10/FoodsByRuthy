import React from "react";
import { Link, NavLink } from "react-router-dom";
import { MapPin, Phone, Clock, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h3 className="font-semibold text-white text-lg mb-3">FoodsByRuthy</h3>
            <p className="text-sm leading-relaxed">
              Authentic flavors and farm-to-table freshness since 2010. We are glad to serve our community.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white text-lg mb-3">Visit</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex gap-2">
                <MapPin className="w-4 h-4 shrink-0 text-orange-400 mt-0.5" />
                <span>142 Oak Street, Riverside, CA 92501</span>
              </li>
              <li className="flex gap-2">
                <Phone className="w-4 h-4 shrink-0 text-orange-400 mt-0.5" />
                <a href="tel:+15551234567" className="hover:text-white transition-colors">
                  (555) 123-4567
                </a>
              </li>
              <li className="flex gap-2">
                <Clock className="w-4 h-4 shrink-0 text-orange-400 mt-0.5" />
                <span>Tue–Sun 11am–10pm · Mon closed</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white text-lg mb-3">Explore</h3>
            <nav className="flex flex-col gap-2 text-sm">
              <NavLink to="/menu" className="hover:text-orange-300 transition-colors">
                Menu
              </NavLink>
              <NavLink to="/about" className="hover:text-orange-300 transition-colors">
                About
              </NavLink>
              <NavLink to="/gallery" className="hover:text-orange-300 transition-colors">
                Gallery
              </NavLink>
              <NavLink to="/contact" className="hover:text-orange-300 transition-colors">
                Contact
              </NavLink>
              <NavLink to="/reservations" className="hover:text-orange-300 transition-colors">
                Reservations
              </NavLink>
            </nav>
          </div>

          <div>
            <h3 className="font-semibold text-white text-lg mb-3">Connect</h3>
            <p className="text-sm mb-4">Follow us for specials and seasonal dishes.</p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-stone-800 hover:bg-orange-600 text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-stone-800 hover:bg-orange-600 text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-stone-500">
          <p>© {year} FoodsByRuthy. All rights reserved.</p>
          <Link to="/contact" className="hover:text-orange-300 transition-colors">
            Get in touch
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
