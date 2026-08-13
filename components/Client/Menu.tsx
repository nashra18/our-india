"use client";
import React from "react";
import Link from "next/link";
import { motion, AnimatePresence, type Easing } from "framer-motion";
import { Playfair_Display, Hind } from "next/font/google";

const freedomSerif = Playfair_Display({ subsets: ["latin"], weight: ["500", "600", "700"] });
const khadiSans = Hind({ subsets: ["latin", "devanagari"], weight: ["400", "500"] });

type Open = {
  readonly menuOpen: boolean;
  readonly setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

function CloseIcon({
  onClick,
  className,
  strokeWidth = 0.8,
}: {
  onClick?: () => void;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      onClick={onClick}
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  );
}

function TwitterIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.9 2.25h3.07l-6.71 7.67 7.89 10.83h-6.18l-4.84-6.33-5.54 6.33H3.5l7.18-8.2L3.13 2.25h6.34l4.38 5.79zm-1.08 16.68h1.7L7.28 4.02h-1.8z" />
    </svg>
  );
}
function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function YoutubeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10.5 9.5v5l4.5-2.5z" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M14.5 21v-7.5h2.5l.4-3H14.5V8.4c0-.87.24-1.46 1.5-1.46h1.6V4.28C17.3 4.19 16.3 4 15.2 4c-2.3 0-3.9 1.4-3.9 4v2.5H8.8v3h2.5V21z" />
    </svg>
  );
}

// --- TRICOLOR BAR — saffron / white / green ---
function TricolorBar({ position }: { position: "top" | "bottom" }) {
  return (
    <div
      className={`absolute ${position === "top" ? "top-0" : "bottom-0"} left-0 w-full h-[6px] flex z-[60] shadow-[0_0_12px_rgba(0,0,0,0.15)]`}
    >
      <div className="flex-1 bg-[#FF9933]" />
      <div className="flex-1 bg-[#F5EFE0]" />
      <div className="flex-1 bg-[#138808]" />
    </div>
  );
}

// --- ASHOKA CHAKRA WATERMARK — two counter-rotating rings of spokes, navy, faint ---
function AshokaChakra() {
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      <motion.svg
        viewBox="0 0 200 200"
        className="w-[78vw] max-w-[620px] opacity-[0.07]"
        animate={{ rotate: 360 }}
        transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="100" cy="100" r="92" fill="none" stroke="#0B1F3A" strokeWidth="2.5" />
        <circle cx="100" cy="100" r="9" fill="#0B1F3A" />
        {spokes.map((angle) => (
          <line
            key={angle}
            x1="100"
            y1="100"
            x2="100"
            y2="10"
            stroke="#0B1F3A"
            strokeWidth="2.2"
            transform={`rotate(${angle} 100 100)`}
          />
        ))}
      </motion.svg>
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0 w-[78vw] max-w-[620px] opacity-[0.045]"
        animate={{ rotate: -360 }}
        transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="100" cy="100" r="60" fill="none" stroke="#C9410E" strokeWidth="1.6" />
      </motion.svg>
    </div>
  );
}

function Bubbles() {
  const bubbles = [
    { color: "#FF9933", size: 90, top: "12%", left: "8%", dx: 30, dy: 40, duration: 9 },
    { color: "#138808", size: 60, top: "70%", left: "6%", dx: -20, dy: 30, duration: 11 },
    { color: "#E8A33D", size: 40, top: "22%", left: "88%", dx: -25, dy: 25, duration: 8 },
    { color: "#138808", size: 110, top: "78%", left: "85%", dx: 25, dy: -30, duration: 13 },
    { color: "#FF9933", size: 55, top: "48%", left: "3%", dx: 20, dy: -35, duration: 10 },
    { color: "#138808", size: 35, top: "10%", left: "50%", dx: -15, dy: 20, duration: 7 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {bubbles.map((b, i) => (
        <motion.span
          key={i}
          initial={{ x: 0, y: 0, opacity: 0.35 }}
          animate={{
            x: [0, b.dx, 0, -b.dx, 0],
            y: [0, b.dy, 0, -b.dy, 0],
            opacity: [0.25, 0.4, 0.3, 0.4, 0.25],
          }}
          transition={{
            duration: b.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            top: b.top,
            left: b.left,
            width: b.size,
            height: b.size,
            borderRadius: "9999px",
            background: b.color,
            filter: "blur(2px)",
          }}
        />
      ))}
    </div>
  );
}

const devanagariNumerals = ["०१", "०२", "०३", "०४", "०५", "०६", "०७", "०८"];

function Menu({ menuOpen, setMenuOpen }: Open) {
  const navLinks = [
    { route: "/", title: "home" },
    { route: "/journey", title: "journey" },
    { route: "/people", title: "people & achievements" },
    { route: "/freedom-fighters", title: "freedom fighters" },
    { route: "/voice-of-india", title: "voice of india" },
    { route: "/why-india", title: "why india" },
    { route: "/contact", title: "contact us" },
  ];

  const socials = [
    { label: "Twitter", href: "https://twitter.com", Icon: TwitterIcon, color: "#FF9933" },
    { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon, color: "#138808" },
    { label: "YouTube", href: "https://youtube.com", Icon: YoutubeIcon, color: "#FF9933" },
    { label: "Facebook", href: "https://facebook.com", Icon: FacebookIcon, color: "#138808" },
  ];

  const primaryEasing: Easing = [0.83, 0, 0.17, 1];
  const secondaryEasing: Easing = [0.65, 0, 0.35, 1];

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.section
          initial={{
            scaleY: 0,
            borderBottomLeftRadius: "50%",
            borderBottomRightRadius: "50%",
          }}
          animate={{
            scaleY: 1,
            borderBottomLeftRadius: "0%",
            borderBottomRightRadius: "0%",
            transition: { duration: 0.7, ease: primaryEasing },
          }}
          exit={{
            scaleY: 0,
            borderBottomLeftRadius: "50%",
            borderBottomRightRadius: "50%",
            transition: { delay: 1 },
          }}
          className={`${
            menuOpen
              ? "visible bg-[#FBF6EC]"
              : "invisible bg-[#FBF6EC]"
          } origin-top-right z-[100] fixed top-0 left-0 w-full h-screen `}
        >
          <TricolorBar position="top" />
          <TricolorBar position="bottom" />
          <motion.div
            initial={{
              scaleY: 0,
              borderBottomLeftRadius: "0%",
              borderBottomRightRadius: "0%",
            }}
            animate={{
              scaleY: 1,
              borderBottomLeftRadius: "50%",
              borderBottomRightRadius: "50%",
              transition: {
                duration: 0.7,
                delay: 0.5,
                ease: primaryEasing,
              },
            }}
            exit={{
              scaleY: 0,
              borderBottomLeftRadius: "0%",
              borderBottomRightRadius: "0%",
            }}
            transition={{ delay: 0.9 }}
            className={`${
              menuOpen ? "visible" : "invisible"
            } origin-top-right relative flex justify-start items-center flex-col w-full h-full overflow-y-auto py-10`}
          >
            <AshokaChakra />
            <Bubbles />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: {
                  duration: 0.4,
                  delay: 0.5,
                  ease: secondaryEasing,
                },
              }}
              exit={{ opacity: 0, transition: { delay: 0 } }}
              className="relative flex justify-center w-full"
            >
              {/* faint tricolor ring behind the close button */}
              <span
                aria-hidden="true"
                className="absolute w-[13vw] sm:w-[9vw] md:w-[6.5vw] lg:w-[4.5vw] aspect-square rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, #FF9933, #F5EFE0, #138808, #F5EFE0, #FF9933)",
                  opacity: 0.18,
                  filter: "blur(1px)",
                }}
              />
              <CloseIcon
                onClick={() => setMenuOpen(false)}
                className="relative w-[10vw] sm:w-[7vw] md:w-[5vw] lg:w-[3.5vw] text-[#0B1F3A] cursor-pointer"
                strokeWidth={0.8}
              />
            </motion.div>

            <nav className="mt-10">
              <ul>
                {navLinks.map((link, i) => (
                  <li
                    key={link.title}
                    className="flex items-center justify-center gap-3 duration-300 list-none"
                  >
                    <span
                      className={`${khadiSans.className} text-[11px] sm:text-[12px] md:text-[13px] tracking-widest ${
                        i % 2 === 0 ? "text-[#FF9933]" : "text-[#138808]"
                      }`}
                    >
                      {devanagariNumerals[i % devanagariNumerals.length]}
                    </span>
                    {/* THE NAVIGATION TEXTS */}
                    <Link href={link.route}>
                      <motion.div
                        initial={{ visibility: "hidden" }}
                        animate={{
                          visibility: "visible",
                          transition: {
                            duration: 0.01,
                            ease: secondaryEasing,
                          },
                        }}
                        exit={{ visibility: "hidden" }}
                        className={`${freedomSerif.className} group relative px-3 text-[6vw] overflow-hidden whitespace-nowrap sm:text-[4vw]  md:text-[3.4vw]
                    lg:text-[2.8vw] xl:text-[2.3vw] leading-[1.15] uppercase tracking-wide text-[#0B1F3A] text-center`}
                        onClick={() => setMenuOpen(false)}
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-1/2 top-1/2 h-[3px] w-full origin-left scale-x-0 -translate-x-1/2 -translate-y-1/2 scale-y-50 transition-transform duration-700 group-hover:scale-x-100"
                          style={{ background: "linear-gradient(to right, #FF9933, #F5EFE0, #138808)" }}
                        />
                        <motion.span
                          initial={{ y: "100%" }}
                          animate={{
                            y: 0,
                            transition: {
                              duration: 1,
                              delay: 0.8,
                              ease: primaryEasing,
                            },
                          }}
                          exit={{
                            y: "100%",
                          }}
                          className="relative inline-block"
                        >
                          {link.title}
                        </motion.span>
                      </motion.div>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* CONTACT + SOCIAL + POLICY FOOTER BLOCK */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.6,
                  delay: 1.1,
                  ease: secondaryEasing,
                },
              }}
              exit={{ opacity: 0, y: 20, transition: { delay: 0 } }}
              className={`${khadiSans.className} mt-48 flex flex-col items-center gap-5 text-[#0B1F3A]`}
            >
              <div
                className="h-[3px] w-16 rounded-full"
                style={{ background: "linear-gradient(to right, #FF9933, #F5EFE0, #138808)" }}
              />

              <a
                href="mailto:india@gmail.com"
                className="text-[12px] sm:text-[13px] tracking-wide text-center"
              >
                india@gmail.com
                <span className="mx-2 text-[#E8A33D]">|</span>
                +91 0000000000
              </a>

              <div className="flex items-center gap-5">
                {socials.map(({ label, href, Icon, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="text-[#0B1F3A] transition-colors duration-300"
                    onMouseEnter={(e) => (e.currentTarget.style.color = color)}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#0B1F3A")}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-[#6B7280]">
                <Link href="/privacy-policy" className="hover:text-[#0B1F3A] transition-colors duration-300">
                  Privacy Policy
                </Link>
                <span>·</span>
                <Link href="/terms" className="hover:text-[#0B1F3A] transition-colors duration-300">
                  Terms & Conditions
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

export default Menu;