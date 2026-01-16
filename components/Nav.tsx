"use client";

import React from "react";
import { Link } from "react-scroll";

const links = [
  { name: "Home", path: "home" },
  { name: "About", path: "about" },
  { name: "Services", path: "services" },
  { name: "Portfolio", path: "portfolio" },
  { name: "Contact", path: "contact" },
] as const;

const base =
  "relative cursor-pointer font-semibold p-2 overflow-hidden transition-all duration-300 rounded-md";

const hover =
  "hover:text-primary after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-1/2 after:w-0 after:h-0 hover:after:w-full hover:after:h-full after:bg-primary/30 after:transition-all after:duration-300 after:origin-left after:rounded-md after:-z-[1]";

const active =
  "text-primary bg-primary/30 after:w-full after:h-full pointer-events-none";

const Nav = () => {
  return (
    <nav className="flex gap-5">
      {links.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          smooth
          spy
          duration={500}
          className={`${base} ${hover}`}
          activeClass={active}
        >
          {item.name}
        </Link>
      ))}
    </nav>
  );
};

export default Nav;
