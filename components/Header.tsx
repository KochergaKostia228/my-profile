"use client";

import Link from "next/link";
import Nav from "./Nav";
import Socials from "./Socials";
import {
  motion,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { useRef, useState } from "react";

const Header = () => {
  const { scrollY } = useScroll();

  const [black, setBlack] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest >= 0 && !black && !timeoutRef.current) {
      timeoutRef.current = setTimeout(() => {
        setBlack(true);
        timeoutRef.current = null;
      }, 300); 
    }

    if (latest === 0) {
      setBlack(false);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    }
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50"
      animate={{
        backgroundColor: black
          ? "rgba(0,0,0,1)"
          : "rgba(0,0,0,0)",
        borderBottom: black ? "1px solid rgba(255,255,255,0.3)" : "none",
      }}
      transition={{
        duration: 0.4,
        ease: "easeOut",
      }}
    >
      <header className="container mx-auto py-2.5 flex justify-between items-center">
        <Link href="/">
          <h1 className="text-[2rem] font-bold">
            Oops<span className="text-primary">Sorry</span>
          </h1>
        </Link>

        <Nav />
        <Socials />
      </header>
    </motion.div>
  );
};

export default Header;
