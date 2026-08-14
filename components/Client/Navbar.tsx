"use client";
import React, { useState } from "react";
import Link from "next/link";
import Menu from "./Menu";
import { motion, type Variants, type Easing } from "framer-motion";
import { Yatra_One, Hind } from "next/font/google";

const freedomSerif = Yatra_One({ subsets: ["latin", "devanagari"], weight: "400" });
const khadiSans = Hind({ subsets: ["latin", "devanagari"], weight: ["400", "500"] });

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navEase: Easing = [0.64, 0, 0.78, 0];
  const nav: Variants = {
    initial: {
      y: "-100%",
    },
    animate: {
      y: "0%",
      transition: {
        duration: 0.5,
        ease: navEase,
      },
    },
  };

  return (
    <>
      <motion.header
        variants={nav}
        initial="initial"
        animate="animate"
        className="z-[99] duration-300 fixed top-0 left-0 w-full bg-transparent"
      >
        <div className="flex justify-between items-center px-6 py-4 2xl:px-10 2xl:py-6">
          {/* LOGO — just colorful text, no icon */}
          <Link href={"/"} className="flex flex-col leading-none">
            <span
              className={`${freedomSerif.className} text-[28px] tracking-[-0.035em] bg-linear-to-r from-[#FF9933] via-[#0B1F3A] to-[#138808] bg-clip-text`}
              style={{ WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
            >
              भारत
            </span>

            {/* <span
              className={`${khadiSans.className} mt-[6px] text-[10px] uppercase tracking-wider text-[#C9410E] dark:text-[#E8A33D]`}
            >
              हमारा देश
            </span> */}
          </Link>

          <div className="flex items-center gap-4 2xl:gap-6">

            {/* MENU BUTTON — bigger lines, light black border under each, no circular wrapper */}
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex items-center justify-center w-[56px] h-[56px] 2xl:w-[68px] 2xl:h-[68px]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-[70%] h-[70%]"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line x1="3" y1="6" x2="21" y2="6" stroke="#000000" strokeOpacity="0.2" strokeWidth="2.6" strokeLinecap="round" />
                <line x1="3" y1="6" x2="21" y2="6" stroke="#FF9933" strokeWidth="1.6" strokeLinecap="round" />

                <line x1="3" y1="12" x2="21" y2="12" stroke="#000000" strokeOpacity="0.2" strokeWidth="2.6" strokeLinecap="round" />
                <line x1="3" y1="12" x2="21" y2="12" stroke="#F5EFE0" strokeWidth="1.6" strokeLinecap="round" />

                <line x1="3" y1="18" x2="21" y2="18" stroke="#000000" strokeOpacity="0.2" strokeWidth="2.6" strokeLinecap="round" />
                <line x1="3" y1="18" x2="21" y2="18" stroke="#138808" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>
      <Menu setMenuOpen={setMenuOpen} menuOpen={menuOpen} />
    </>
  );
}

export default Navbar;