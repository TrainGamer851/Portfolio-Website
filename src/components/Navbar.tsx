"use client";

import { useState } from "react";
import ThemePicker from "@/components/ThemePicker";
import { Menu, X } from "lucide-react";
import { navigation, profile } from "@/data/portfolio";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="content-width nav-row" aria-label="Main navigation">
        <a
          href="#home"
          className="nav-brand"
          onClick={() => setIsOpen(false)}
          aria-label={`${profile.name} — Home`}
        >
          &lt;{profile.initials} /&gt;
        </a>
        <ul className="desktop-navigation">
          {navigation.map(({ name, href }) => (
            <li key={name}>
              <a href={href}>{name}</a>
            </li>
          ))}
        </ul>
        <ThemePicker />
        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
        <ul
          className="mobile-navigation"
          id="mobile-navigation"
          hidden={!isOpen}
        >
          {navigation.map(({ name, href }) => (
            <li key={name}>
              <a href={href} onClick={() => setIsOpen(false)}>
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
