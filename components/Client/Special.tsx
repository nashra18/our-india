"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { Languages, Utensils, Landmark, Sparkles, Flag, ArrowRight } from "lucide-react";
import { satoshiLight, satoshiRegular, satoshiMedium, rigata } from "../../font/font";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ========================================================================= */
/* PALETTE                                                                   */
/* ========================================================================= */

const CREAM = "#F5EFE0";

/* ========================================================================= */
/* DATA                                                                      */
/* ========================================================================= */

const indiaStories = [
  {
    number: "01",
    title: "Many languages.",
    text: "From Punjabi to Malayalam, from Bengali to Marathi — over 19,500 dialects live inside one border, and somehow, everyone still understands what home sounds like.",
    image: "/india/languages.png",
    icon: Languages,
    tint: "saffron",
  },
  {
    number: "02",
    title: "Many cultures.",
    text: "A wedding in Kerala looks nothing like one in Punjab. A festival in Bengal shares almost nothing with one in Rajasthan. And yet, every one of them feels unmistakably Indian.",
    image: "/freedom/indian-culture.png",
    icon: Sparkles,
    tint: "green",
  },
  {
    number: "03",
    title: "Many tables.",
    text: "Cross a state line and the food changes entirely — the spice, the grain, the way a meal is even served. Every region writes its own recipe for the same idea: home-cooked.",
    image: "/india/food.png",
    icon: Utensils,
    tint: "saffron",
  },
  {
    number: "04",
    title: "Many histories.",
    text: "Empires rose and fell here, freedom was fought for street by street, and none of it was forgotten — carried forward instead, in stories told at every dinner table.",
    image: "/india/history.png",
    icon: Landmark,
    tint: "green",
  },
  {
    number: "05",
    title: "One India.",
    text: "Not because everyone speaks the same language, eats the same food, or prays the same way. Because somewhere between all that difference, everyone still calls it home.",
    image: "/india/religion.png",
    icon: Flag,
    tint: "saffron",
  },
];

const problems = [
  "Corruption",
  "Unemployment",
  "Poverty",
  "Rape",
  "Dowry",
  "Casteism",
  
  
  "Discrimination",
  "Childlabor",
  
  "Harassment",
  
  
  "Nepotism",
  "Scams",
  "Pollution",
  "Deforestation",

  "Homelessness",
  "Malnutrition",
  "Illiteracy",
  "WaterScarcity",
  
  "Inflation",
  "Underfunding",
  "Redtapism",
  "Judicialdelay",
  "Cybercrime",
  "Misinformation",
  "Drugabuse",
  "Smuggling",
  "Encroachment",
  "Littering",
  "Overcrowding",
  "Congestion",

  "Extortion",
  "Blackmoney",
  "Exploitation"
];

const freedomFightersMarquee = [
  {
    image: "/people/antim-panghal.png",
    name: "Antim Panghal",
    achievement: "India's first U20 World Champion in women's wrestling",
  },
  {
    image: "/people/gukesh-chess.png",
    name: "D. Gukesh",
    achievement: "Youngest undisputed World Chess Champion",
  },
  {
    image: "/people/raj-shamani.png",
    name: "Raj Shamani",
    achievement: "Entrepreneur and host of the Figuring Out podcast",
  },
  {
    image: "/people/nikhat-zareen.png",
    name: "Nikhat Zareen",
    achievement: "Two-time World Boxing Champion",
  },
  {
    image: "/people/suhani-mohan.png",
    name: "Suhani Mohan",
    achievement: "Co-founder of Saral Designs, advancing affordable menstrual hygiene",
  },
];

const modernIndiaMarquee = [
  {
    image: "/people/manu-bhaker.png",
    name: "Manu Bhaker",
    achievement: "First Indian to win two medals at the same Olympic Games",
  },
  {
    image: "/people/lakshya-sen.png",
    name: "Lakshya Sen",
    achievement: "Commonwealth Games champion and Thomas Cup winner",
  },
  {
    image: "/people/neeraj=chopra.png",
    name: "Neeraj Chopra",
    achievement: "India's first Olympic gold medallist in athletics",
  },
  {
    image: "/people/ritesh-agarwal.png",
    name: "Ritesh Agarwal",
    achievement: "Founder and Group CEO of OYO's parent company",
  },
  {
    image: "/people/ritu-karidhai.png",
    name: "Ritu Karidhal",
    achievement: "ISRO scientist and mission director of Chandrayaan-2",
  },
];

/* ========================================================================= */
/* TRICOLOR HELPERS                                                          */
/* ========================================================================= */

function TricolorBar({ className = "" }: { className?: string }) {
  return (
    <div className={`flex h-[3px] w-14 overflow-hidden rounded-full ${className}`}>
      <span className="h-full flex-1 bg-[#FF9933]" />
      <span className="h-full flex-1 bg-white" />
      <span className="h-full flex-1 bg-[#138808]" />
    </div>
  );
}

function TricolorWord({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="bg-linear-to-r from-[#FF9933] via-[#f4d9a0] to-[#138808] bg-clip-text"
      style={{ WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
    >
      {children}
    </span>
  );
}

/* ========================================================================= */
/* STORY CARD                                                               */
/* ========================================================================= */

interface StorySceneProps {
  item: (typeof indiaStories)[number];
  index: number;
}

function StoryScene({ item, index }: StorySceneProps) {
  const fromLeft = index % 2 === 0;
  const Icon = item.icon;
  const isSaffron = item.tint === "saffron";
  const accent = isSaffron ? "#c96a00" : "#0f6b06";

  return (
    <motion.article
      className="story-scene relative block w-full overflow-hidden px-5 py-14 md:px-12 md:py-20 lg:px-16 lg:py-24"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative mx-auto w-full max-w-6xl">
        <div className="pointer-events-none absolute -left-2 -top-6">
          <span
            className="select-none font-medium leading-none tracking-[-0.1em] text-black/[0.035]"
            style={{ fontSize: "clamp(6rem, 15vw, 16rem)" }}
          >
            {item.number}
          </span>
        </div>

        <div className="relative z-10 mb-6 flex items-center gap-3 md:mb-9">
          <span
            className="text-[9px] uppercase tracking-[0.35em]"
            style={{ color: accent, opacity: 0.6 }}
          >
            India / A story of differences
          </span>
        </div>

        <div
          className={`relative z-10 flex w-full flex-col items-center gap-8 md:gap-12 lg:gap-14 ${
            fromLeft ? "md:flex-row" : "md:flex-row-reverse"
          }`}
        >
          <motion.div
            className="story-card relative w-full md:w-[52%]"
            initial={{ opacity: 0, x: fromLeft ? -36 : 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
          >
            <div
              className={`story-image-wrapper relative h-[30vh] min-h-[210px] w-[92%] overflow-hidden sm:h-[34vh] md:h-[48vh] md:min-h-[360px] md:w-full shadow-[0_25px_50px_-25px_rgba(0,0,0,0.28)] ${
                fromLeft
                  ? "rounded-tl-[2.75rem] rounded-br-[2.75rem] rounded-tr-2xl rounded-bl-2xl"
                  : "rounded-tr-[2.75rem] rounded-bl-[2.75rem] rounded-tl-2xl rounded-br-2xl"
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                priority={index === 0}
                className="story-image object-cover transition-transform duration-700 ease-out hover:scale-[1.025]"
                sizes="(max-width: 768px) 100vw, 52vw"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/25 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            className="story-content relative z-10 w-full md:w-[48%]"
            initial={{ opacity: 0, x: fromLeft ? 36 : -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="story-content-inner rounded-3xl p-7 md:p-9">
              <div className="story-meta mb-5 flex items-center gap-4">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    isSaffron ? "bg-[#FF9933]/10 text-[#c96a00]" : "bg-[#138808]/10 text-[#0f6b06]"
                  }`}
                >
                  <Icon size={18} strokeWidth={1.75} />
                </span>
                <span className="h-px w-8 bg-black/15" />
                <span
                  className="text-[9px] uppercase tracking-[0.3em]"
                  style={{ color: accent, opacity: 0.75 }}
                >
                  India
                </span>
              </div>

              <h3
                className="story-title max-w-xl font-medium leading-[0.88] tracking-[-0.06em]"
                style={{ fontSize: "clamp(2.4rem, 5vw, 5rem)" }}
              >
                {item.title.split(" ")[0]}{" "}
                <TricolorWord>{item.title.split(" ").slice(1).join(" ")}</TricolorWord>
              </h3>

              <TricolorBar className="mt-5" />

              <p
                className="story-description mt-6 max-w-md leading-relaxed"
                style={{
                  fontFamily: satoshiRegular.style.fontFamily,
                  fontSize: "clamp(0.95rem, 1.3vw, 1.1rem)",
                  color: "#3d3730",
                }}
              >
                {item.text}
              </p>

              <div className="mt-7 flex items-center gap-3" style={{ color: accent, opacity: 0.7 }}>
                <span className="h-px w-8 bg-current" />
                <span className="text-[9px] uppercase tracking-[0.3em]">Continue</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

/* ========================================================================= */
/* IMAGE MARQUEE                                                             */
/* ========================================================================= */

interface MarqueeItem {
  image: string;
  name: string;
  achievement: string;
}

interface ImageMarqueeProps {
  direction: "left" | "right";
  items: MarqueeItem[];
}

function ImageMarquee({ direction, items }: ImageMarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div className="marquee-window w-[120%] -translate-x-[10%] overflow-hidden">
      <div
        className={`marquee-track flex w-max items-center gap-5 ${
          direction === "left" ? "animate-india-left" : "animate-india-right"
        }`}
      >
        {doubled.map((item, index) => (
          <div
            key={`${item.image}-${item.name}-${index}`}
            className={`marquee-image relative h-[28vw] max-h-[300px] min-h-[170px] w-[36vw] min-w-[250px] max-w-[430px] shrink-0 overflow-hidden shadow-[0_20px_45px_-20px_rgba(0,0,0,0.3)] ${
              index % 2 === 0
                ? "rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-lg rounded-bl-lg"
                : "rounded-tr-[2.5rem] rounded-bl-[2.5rem] rounded-tl-lg rounded-br-lg"
            }`}
          >
            <Image src={item.image} alt={item.name} fill className="object-cover" sizes="430px" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent p-4">
              <p className="text-sm font-medium text-white">{item.name}</p>
              <p className="text-[11px] text-white/75">{item.achievement}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProblemTypewriter() {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = problems[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex((value) => value + 1), 105);
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1500);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((value) => value - 1), 55);
    } else {
      setDeleting(false);
      setWordIndex((value) => (value + 1) % problems.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex]);

  return (
    <div
      className="min-h-[1.05em] font-medium leading-[0.85] tracking-[-0.07em] text-[#8a1f1f]"
      style={{
        fontFamily: rigata.style.fontFamily,
        fontSize: "clamp(4rem, 13vw, 11rem)",
      }}
      aria-live="polite"
    >
      {problems[wordIndex].slice(0, charIndex)}
      <span className="ml-1 inline-block h-[0.72em] w-[2px] translate-y-[0.04em] animate-pulse bg-current align-middle" />
    </div>
  );
}

/* ========================================================================= */
/* ANIMATED TRAILING DOTS ("writing it.....")                               */
/* ========================================================================= */

function WritingDots() {
  const [count, setCount] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((value) => (value % 5) + 1);
    }, 420);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="inline-flex items-end gap-1 pb-[0.12em] align-baseline">
      {Array.from({ length: 5 }).map((_, index) => (
        <span
          key={index}
          className="h-2 w-2 rounded-full bg-current transition-opacity duration-300 md:h-3 md:w-3"
          style={{ opacity: index < count ? 1 : 0.15 }}
        />
      ))}
    </span>
  );
}

/* ========================================================================= */
/* MAIN                                                                      */
/* ========================================================================= */

export default function IndiaJourney() {
  const root = useRef<HTMLDivElement>(null);
  const brightnessSection = useRef<HTMLDivElement>(null);

  return (
    <main
      ref={root}
      className="relative w-full overflow-hidden text-[#151515]"
      style={{ backgroundColor: CREAM }}
    >
      {/* ================================================================== */}
      {/* WHY INDIA                                                           */}
      {/* ================================================================== */}

      <section
        className="relative flex min-h-screen flex-col items-center justify-center px-6 py-32 text-center md:px-16"
        style={{ backgroundColor: CREAM }}
      >
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-6 flex items-center gap-4 text-xs uppercase tracking-[0.35em] text-[#b45309]"
          >
            <span className="h-px w-8 bg-[#b45309]/25" />
            A country of contradictions
            <span className="h-px w-8 bg-[#b45309]/25" />
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl text-[14vw] font-medium leading-[0.82] tracking-[-0.08em] md:text-[9vw]"
          >
            Why <TricolorWord>India</TricolorWord>
            <br />
            is so special.
          </motion.h1>

          <TricolorBar className="mt-9" />

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-9 max-w-lg text-base leading-relaxed text-[#5c5248] md:text-xl"
          >
            Maybe it isn&apos;t one thing.
            <br />
            Maybe that&apos;s exactly the point.
          </motion.p>
        </div>
      </section>

      {/* ================================================================== */}
      {/* SPECIAL CARDS                                                       */}
      {/* ================================================================== */}

      <section className="relative py-8 md:py-16" style={{ backgroundColor: CREAM }}>
        <div className="relative h-full w-full">
          {indiaStories.map((item, index) => (
            <StoryScene key={item.number} item={item} index={index} />
          ))}
        </div>
      </section>

      {/* ================================================================== */}
      {/* PROBLEMS                                                            */}
      {/* ================================================================== */}

      <section className="problem-section relative overflow-hidden bg-[#dededb] px-5 py-28 text-[#242424] shadow-[inset_0_50px_70px_-55px_rgba(0,0,0,0.35),inset_0_-50px_70px_-55px_rgba(0,0,0,0.35)] md:px-12 md:py-40 lg:px-16">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b to-transparent md:h-40"
          style={{ backgroundImage: `linear-gradient(to bottom, ${CREAM}, transparent)` }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t to-transparent md:h-40"
          style={{ backgroundImage: `linear-gradient(to top, ${CREAM}, transparent)` }}
        />

        <div className="relative mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-8 font-medium leading-[0.95] tracking-[-0.02em] text-[#5c5248]"
            style={{
              fontFamily: satoshiMedium.style.fontFamily,
              fontSize: "clamp(1.6rem, 4.2vw, 3.2rem)",
            }}
          >
            The <TricolorWord>India</TricolorWord> we don&apos;t celebrate
          </motion.p>

          <ProblemTypewriter />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-12 max-w-2xl text-base leading-relaxed text-[#57524c] md:ml-[25%] md:text-xl"
            style={{ fontFamily: satoshiRegular.style.fontFamily }}
          >
            Behind the colour, the celebrations and the stories we proudly
            tell, there are problems that still demand our attention. A better
            India begins when we stop looking away and start asking what we can
            change.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-8 md:ml-[25%]"
          >
             
      <Link
        href="/Problems"
        className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-9 py-3.5 text-xs font-bold uppercase tracking-[0.2em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          backgroundColor: "#1E1710",
          color: "#F5EFE0",
          boxShadow:
            "0 20px 45px -20px #1E171080, 0 0 0 1px #D9720A33",
        }}
      >
        <span
          aria-hidden
          className="absolute inset-0 -z-0 -translate-x-[120%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[120%]"
          style={{
            background:
              "linear-gradient(100deg, transparent 20%, #D9720A33 45%, #ffffff22 55%, #0F7B3D33 70%, transparent 85%)",
          }}
        />

        <span className="relative z-10">
          Veiw Full Problems
        </span>

        <svg
          aria-hidden
          viewBox="0 0 16 16"
          fill="none"
          className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          style={{ color: "#D9720A" }}
        >
          <path
            d="M3 8h10M9 4l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Link>
          </motion.div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* BEYOND THE PROBLEMS                                                 */}
      {/* ================================================================== */}

      <section
        ref={brightnessSection}
        className="relative overflow-hidden py-40 text-[#151515]"
        style={{ backgroundColor: CREAM }}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-16">
          <div className="mb-32 max-w-6xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-8 text-xs uppercase tracking-[0.35em] text-[#0f6b06]"
            >
              Beyond the darkness
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[14vw] font-medium leading-[0.82] tracking-[-0.07em] md:text-[10vw]"
            >
              Beyond
              <br />
              the <TricolorWord>problems.</TricolorWord>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-10 max-w-xl text-base leading-relaxed text-[#5c5248] md:ml-[25%] md:text-xl"
            >
              Change doesn&apos;t always arrive loudly. Sometimes it begins
              with ordinary people deciding that tomorrow should look
              different.
            </motion.p>
          </div>
        </div>

        {/* TOP MARQUEE */}
        <div className="relative py-5">
          <ImageMarquee direction="left" items={freedomFightersMarquee} />
        </div>

        {/* SECOND MARQUEE */}
        <div className="relative py-5">
          <ImageMarquee direction="right" items={modernIndiaMarquee} />
        </div>

        {/* FINAL STORY */}
        <div className="final-story mx-auto flex max-w-7xl flex-col justify-center px-6 py-32 md:px-16 md:py-44">
          <p
            className="text-xl text-[#8a7f70] md:text-3xl"
            style={{ fontFamily: satoshiLight.style.fontFamily }}
          >
            The story is not over.
          </p>

          <h2
            className="mt-5 max-w-6xl text-[13vw] font-medium leading-[0.82] tracking-[-0.07em] md:text-[9vw]"
            style={{ fontFamily: rigata.style.fontFamily }}
          >
            We are still
            <br />
            <TricolorWord>writing</TricolorWord> it<WritingDots />
          </h2>

          <div className="mt-16 flex items-center gap-4 text-[#8a7f70]">
            <TricolorBar />
            <span className="text-xs uppercase tracking-[0.3em]">
              India / 2026
            </span>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* MARQUEE CSS                                                         */}
      {/* ================================================================== */}

      <style jsx global>{`
        @keyframes india-left {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50%, 0, 0); }
        }

        @keyframes india-right {
          from { transform: translate3d(-50%, 0, 0); }
          to { transform: translate3d(0, 0, 0); }
        }

        .animate-india-left {
          animation: india-left 30s linear infinite;
        }

        .animate-india-right {
          animation: india-right 34s linear infinite;
        }

        @media (max-width: 768px) {
          .animate-india-left { animation-duration: 24s; }
          .animate-india-right { animation-duration: 27s; }
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-india-left,
          .animate-india-right {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}