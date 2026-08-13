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
          {/* LOGO — BHARAT */}
          <Link href={"/"} className="flex flex-col leading-none">
 <div className="group flex items-center gap-3 text-[#0B1F3A] dark:text-[#F5EFE0]">

  {/* Journey Mark */}
  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="h-10 w-10"
      aria-hidden="true"
    >
      {/* Journey path */}
      <path
        d="M6 29C10 29 11 12 19 12C27 12 25 27 34 8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Beginning */}
      <circle
        cx="6"
        cy="29"
        r="2"
        fill="currentColor"
      />

      {/* Destination */}
      <circle
        cx="34"
        cy="8"
        r="2.8"
        className="fill-[#C9410E] dark:fill-[#E8A33D]"
      />
    </svg>
  </div>

  {/* Wordmark */}
  <div className="flex flex-col leading-none">
    <span
      className={`${freedomSerif.className} text-[23px] tracking-[-0.035em]`}
    >
      भारत
    </span>

    <span
      className={`${khadiSans.className} mt-[6px] text-[7px] uppercase tracking-[0.32em] opacity-65`}
    >
      A Story of Freedom
    </span>
  </div>

</div>


          </Link>

          <div className="flex items-center gap-4 2xl:gap-6">
            
            <Link href="/contact" className="hidden sm:block">
              <button
                className={`${khadiSans.className} group relative overflow-hidden rounded-full border border-[#C9410E] dark:border-[#E8A33D] px-6 py-2.5 2xl:px-8 2xl:py-3 text-[13px] 2xl:text-[15px] uppercase tracking-wide text-[#C9410E] dark:text-[#E8A33D] transition-colors duration-300 hover:text-[#FBF6EC] dark:hover:text-[#0B1F3A]`}
              >
                <span
                  className="absolute inset-0 -z-10 origin-left scale-x-0 bg-[#C9410E] dark:bg-[#E8A33D] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                Share Your Vision
              </button>
            </Link>

            {/* MENU BUTTON — tricolor (saffron / white / green) three-line icon */}
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex items-center justify-center rounded-full border border-[#0B1F3A] dark:border-[#F5EFE0] w-[48px] h-[48px] 2xl:w-[60px] 2xl:h-[60px] text-[#0B1F3A] dark:text-[#F5EFE0]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-[45%] h-[45%]"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line x1="4" y1="6" x2="20" y2="6" stroke="#FF9933" strokeWidth="1.6" strokeLinecap="round" />
                <line x1="4" y1="12" x2="20" y2="12" stroke="#F5EFE0" strokeWidth="1.6" strokeLinecap="round" />
                <line x1="4" y1="18" x2="20" y2="18" stroke="#138808" strokeWidth="1.6" strokeLinecap="round" />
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