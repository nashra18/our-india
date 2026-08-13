"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { Languages, Utensils, Landmark, Sparkles, Flag, ArrowRight } from "lucide-react";
import { satoshiLight, satoshiRegular, satoshiMedium, rigata } from "../../font/font";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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
    image: "/india/religion.png",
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
    image: "/india/seasons.png",
    icon: Flag,
    tint: "saffron",
  },
];

const problems = [
  "Corruption",
  "Rapes",
  "Discrimination",
  "Reservation",
];

const marqueeImages = [
  "/quotes/Bhagat.png",
  "/quotes/Mangal.png",
  "/quotes/Tagore.png",
  "/quotes/Bose.png",
  "/quotes/Chandra.png",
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

/* Wraps an important word in a saffron -> white -> green gradient fill */
function TricolorWord({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-[#FF9933] via-[#f4d9a0] to-[#138808] bg-clip-text text-transparent">
      {children}
    </span>
  );
}

/* ========================================================================= */
/* STORY CARD                                                               */
/*                                                                           */
/* Cards are stacked vertically.                                            */
/* Each new card slides in from the opposite side on scroll.                */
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
      className="story-scene relative block w-full overflow-hidden px-5 py-20 md:px-12 md:py-28 lg:px-16 lg:py-36"
      initial={{ opacity: 0, x: fromLeft ? -120 : 120, y: 20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* colourful ambient blob */}
      <div
        aria-hidden
        className={`pointer-events-none absolute -z-10 h-[38rem] w-[38rem] rounded-full blur-3xl ${
          isSaffron
            ? "bg-[#FF9933]/[0.09]"
            : "bg-[#138808]/[0.09]"
        } ${fromLeft ? "-left-40 -top-20" : "-right-40 -top-20"}`}
      />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="pointer-events-none absolute -left-2 -top-8">
          <span
            className="select-none font-medium leading-none tracking-[-0.1em] text-black/[0.035]"
            style={{ fontSize: "clamp(8rem, 20vw, 22rem)" }}
          >
            {item.number}
          </span>
        </div>

        <div className="relative z-10 mb-8 flex items-center gap-3 md:mb-12">
          <span
            className="text-[9px] uppercase tracking-[0.35em]"
            style={{ color: accent, opacity: 0.6 }}
          >
            India / A story of differences
          </span>
        </div>

        <div
          className={`relative z-10 flex w-full flex-col items-center gap-10 md:gap-16 lg:gap-20 ${
            fromLeft ? "md:flex-row" : "md:flex-row-reverse"
          }`}
        >
          <motion.div
            className="story-card relative w-full md:w-[56%]"
            initial={{ opacity: 0, x: fromLeft ? -60 : 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -5 }}
          >
            <div
              className={`story-image-wrapper relative h-[38vh] min-h-[250px] w-[92%] overflow-hidden sm:h-[42vh] md:h-[62vh] md:min-h-[460px] md:w-full shadow-[0_30px_60px_-25px_rgba(0,0,0,0.28)] ${
                fromLeft
                  ? "rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-2xl rounded-bl-2xl"
                  : "rounded-tr-[3.5rem] rounded-bl-[3.5rem] rounded-tl-2xl rounded-br-2xl"
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                priority={index === 0}
                className="story-image object-cover transition-transform duration-700 ease-out hover:scale-[1.025]"
                sizes="(max-width: 768px) 100vw, 56vw"
              />

              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/25 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            className="story-content relative z-10 w-full md:w-[44%]"
            initial={{ opacity: 0, x: fromLeft ? 60 : -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="story-content-inner">
              <div className="story-meta mb-6 flex items-center gap-4">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full ${
                    isSaffron
                      ? "bg-[#FF9933]/10 text-[#c96a00]"
                      : "bg-[#138808]/10 text-[#0f6b06]"
                  }`}
                >
                  <Icon size={20} strokeWidth={1.75} />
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
                className="story-title max-w-xl font-medium leading-[0.86] tracking-[-0.07em]"
                style={{ fontSize: "clamp(3.2rem, 6.5vw, 7rem)" }}
              >
                {item.title.split(" ")[0]}{" "}
                <TricolorWord>{item.title.split(" ").slice(1).join(" ")}</TricolorWord>
              </h3>

              <TricolorBar className="mt-6" />

              <p
                className="story-description mt-7 max-w-md leading-relaxed"
                style={{
                  fontFamily: satoshiRegular.style.fontFamily,
                  fontSize: "clamp(1.05rem, 1.5vw, 1.3rem)",
                  color: "#3d3730",
                }}
              >
                {item.text}
              </p>

              <div
                className="mt-9 flex items-center gap-3"
                style={{ color: accent, opacity: 0.7 }}
              >
                <span className="h-px w-8 bg-current" />
                <span className="text-[9px] uppercase tracking-[0.3em]">
                  Continue
                </span>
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

interface ImageMarqueeProps {
  direction: "left" | "right";
}

function ImageMarquee({ direction }: ImageMarqueeProps) {
  const images = [...marqueeImages, ...marqueeImages];

  return (
    <div className="marquee-window w-[120%] -translate-x-[10%] overflow-hidden">
      <div
        className={`marquee-track flex w-max items-center gap-5 ${
          direction === "left" ? "animate-india-left" : "animate-india-right"
        }`}
      >
        {images.map((image, index) => (
          <div
            key={`${image}-${index}`}
            className={`marquee-image relative h-[28vw] max-h-[300px] min-h-[170px] w-[36vw] min-w-[250px] max-w-[430px] shrink-0 overflow-hidden shadow-[0_20px_45px_-20px_rgba(0,0,0,0.3)] ${
              index % 2 === 0
                ? "rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-lg rounded-bl-lg"
                : "rounded-tr-[2.5rem] rounded-bl-[2.5rem] rounded-tl-lg rounded-br-lg"
            }`}
          >
            <Image
              src={image}
              alt=""
              fill
              className="object-cover"
              sizes="430px"
            />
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

  useGSAP(
    () => {
      /* =================================================================== */
      /* DARK → LIGHT                                                        */
      /* =================================================================== */

      if (root.current && brightnessSection.current) {
        gsap.to(root.current, {
          backgroundColor: "#fef3c7",
          color: "#151515",
          ease: "none",
          scrollTrigger: {
            trigger: brightnessSection.current,
            start: "top 90%",
            end: "top 20%",
            scrub: 1.2,
          },
        });
      }

      /* =================================================================== */
      /* MARQUEE PARALLAX                                                    */
      /* =================================================================== */

      const marqueeElements = gsap.utils.toArray<HTMLElement>(".marquee-image");

      marqueeElements.forEach((image, index) => {
        gsap.to(image, {
          y: index % 2 === 0 ? -25 : 25,
          rotate: index % 2 === 0 ? -1 : 1,
          ease: "none",
          scrollTrigger: {
            trigger: brightnessSection.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      /* =================================================================== */
      /* FINAL STORY                                                         */
      /* =================================================================== */

      const finalStory = document.querySelector<HTMLElement>(".final-story");

      if (finalStory) {
        gsap.fromTo(
          finalStory,
          { opacity: 0, y: 60, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: finalStory,
              start: "top 80%",
              end: "top 45%",
              scrub: true,
            },
          }
        );
      }
    },
    { scope: root }
  );

  return (
    <main
      ref={root}
      className="relative w-full overflow-hidden bg-amber-50 text-[#151515]"
    >
      {/* ================================================================== */}
      {/* WHY INDIA                                                           */}
      {/* ================================================================== */}

      <section className="relative flex min-h-screen flex-col items-center justify-center bg-amber-50 px-6 py-32 text-center md:px-16">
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

      <section className="relative bg-amber-50 py-8 md:py-16">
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
        {/* soft fade so the gray doesn't hit abruptly */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-amber-50 to-transparent md:h-40" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-amber-50 to-transparent md:h-40" />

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
            <button
              type="button"
              className="group inline-flex items-center gap-3 rounded-full bg-[#242424] px-7 py-3.5 text-sm tracking-[0.05em] text-white transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#8a1f1f]"
            >
              See full problems
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* BEYOND THE PROBLEMS                                                 */}
      {/* ================================================================== */}

      <section
        ref={brightnessSection}
        className="relative overflow-hidden bg-amber-50 py-40 text-[#151515]"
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
          <ImageMarquee direction="left" />
        </div>

        {/* SECOND MARQUEE */}
        <div className="relative py-5">
          <ImageMarquee direction="right" />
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