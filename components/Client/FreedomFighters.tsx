"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import Link from "next/link";
import {
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "motion/react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);
}

/* ------------------------------------------------------------------ */
/* Data                                                               */
/* ------------------------------------------------------------------ */

export interface Fighter {
  name: string;
  years: string;
  title: string;
  quote: string;
  description: string;
  image?: string;
  desktopImage?: string;
  accent: string;
}

const DEFAULT_FIGHTERS: Fighter[] = [
  {
    name: "Mahatma Gandhi",
    years: "1869 – 1948",
    title: "Father of the Nation",
    quote: "Be the change you wish to see.",
    description:
      "Led India's independence movement through disciplined non-violence, turning civil disobedience into a force strong enough to move an empire.",
    accent: "#C9A24B",
    image: "/freedom/freedomG.png",
    desktopImage: "/freedom/freedomG-desktop.png",
  },
  {
    name: "Bhagat Singh",
    years: "1907 – 1931",
    title: "Revolutionary",
    quote: "They may kill me, but they cannot kill my ideas.",
    description:
      "A fearless young revolutionary whose execution at twenty-three turned him into a symbol of defiance for a generation that followed.",
    accent: "#C15B3E",
    image: "/freedom/freedomB.png",
    desktopImage: "/freedom/freedomB-desktop.png",
  },
  {
    name: "Subhas Chandra Bose",
    years: "1897 – 1945",
    title: "Netaji",
    quote: "Give me blood, and I will give you freedom.",
    description:
      "Commanded the Indian National Army and carried the fight for independence beyond India's borders, refusing to wait for freedom to be granted.",
    accent: "#4C6B54",
    image: "/freedom/freedomSB.png",
    desktopImage: "/freedom/freedomSB-desktop.png",
  },
  {
    name: "Sarojini Naidu",
    years: "1879 – 1949",
    title: "The Nightingale of India",
    quote: "A country's greatness lies in its ideals of love and sacrifice.",
    description:
      "Poet and orator who became the first Indian woman to lead the Indian National Congress, using her voice to draw ordinary people into the national movement.",
    accent: "#8E4B6B",
    image: "/freedom/freedomS.png",
    desktopImage: "/freedom/freedomSN-desktop.png",
  },
  {
    name: "Sardar Vallabhbhai Patel",
    years: "1875 – 1950",
    title: "The Iron Man of India",
    quote: "Manpower without unity is not a strength.",
    description:
      "Unified over five hundred princely states into a single sovereign nation, the quiet, unglamorous work that made the republic possible.",
    accent: "#3E6B8A",
    image: "/freedom/fredomV.png",
    desktopImage: "/freedom/fredomV-desktop.png",
  },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);

/* ------------------------------------------------------------------ */
/* Reduced motion                                                     */
/* ------------------------------------------------------------------ */

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    setReduced(mq.matches);

    const listener = (e: MediaQueryListEvent) => {
      setReduced(e.matches);
    };

    mq.addEventListener("change", listener);

    return () => {
      mq.removeEventListener("change", listener);
    };
  }, []);

  return reduced;
}

/* ------------------------------------------------------------------ */
/* Fallback (no image available)                                      */
/* ------------------------------------------------------------------ */

function FighterFallback({ fighter }: { fighter: Fighter }) {
  return (
    <div
      className="flex h-full w-full items-center justify-center"
      style={{
        background: `radial-gradient(circle at 50% 30%, ${fighter.accent}33, #F5EFE0 75%)`,
      }}
    >
      <span
        className="font-serif text-[18vw] leading-none opacity-20 md:text-[10vw]"
        style={{
          color: fighter.accent,
          fontFamily: "'Fraunces', serif",
        }}
      >
        {fighter.name
          .split(" ")
          .map((w) => w[0])
          .join("")}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Portrait layer                                                     */
/* ------------------------------------------------------------------ */

function PortraitLayer({
  fighter,
  index,
  total,
  progress,
  isLast,
}: {
  fighter: Fighter;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isLast: boolean;
}) {
  const step = 1 / total;

  const start = index * step;
  const end = (index + 1) * step;

  const bottom = useTransform(
    progress,
    [start, end],
    isLast ? ["0%", "0%"] : ["0%", "100%"],
    { clamp: true }
  );

  const scale = useTransform(
    progress,
    [Math.max(0, start - step), end],
    isLast ? [1, 1] : [1.08, 1],
    { clamp: true }
  );

  const clipPath = useTransform(
    bottom,
    (v) => `inset(0% 0% ${v} 0%)`
  );

  const [mobileImgError, setMobileImgError] = useState(false);
  const [desktopImgError, setDesktopImgError] = useState(false);

  const desktopSrc = fighter.desktopImage || fighter.image;

  return (
    <motion.div
      className="absolute inset-0"
      style={{
        clipPath,
        scale,
        zIndex: total - index,
      }}
    >
      {/* Mobile / tablet portrait */}
      <div className="block h-full w-full md:hidden">
        {fighter.image && !mobileImgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={fighter.image}
            alt={fighter.name}
            className="h-full w-full object-cover"
            onError={() => setMobileImgError(true)}
          />
        ) : (
          <FighterFallback fighter={fighter} />
        )}
      </div>

      {/* Desktop portrait — separate crop/asset */}
      <div className="hidden h-full w-full md:block">
        {desktopSrc && !desktopImgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={desktopSrc}
            alt={fighter.name}
            className="h-full w-full object-cover"
            onError={() => setDesktopImgError(true)}
          />
        ) : (
          <FighterFallback fighter={fighter} />
        )}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#F5EFE0] via-[#F5EFE0]/60 to-transparent" />

      <div className="absolute inset-0 bg-gradient-to-r from-[#F5EFE0]/85 via-transparent to-transparent md:from-[#F5EFE0]/95" />
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Text layer                                                         */
/* ------------------------------------------------------------------ */

function TextLayer({
  fighter,
  index,
  total,
  progress,
  isLast,
}: {
  fighter: Fighter;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isLast: boolean;
}) {
  const step = 1 / total;

  const start = index * step;
  const lo = start - 0.4 * step;
  const hi = start + 0.1 * step;
  const buffer = 0.03 * step;

  const opacity = useTransform(
    progress,
    isLast
      ? [lo - buffer, lo, 1]
      : [lo - buffer, lo, hi, hi + buffer],
    isLast ? [0, 1, 1] : [0, 1, 1, 0],
    { clamp: true }
  );

  const y = useTransform(
    progress,
    isLast
      ? [lo - buffer, lo, 1]
      : [lo - buffer, lo, hi, hi + buffer],
    isLast ? [16, 0, 0] : [16, 0, 0, -16],
    { clamp: true }
  );

  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      style={{ opacity, y }}
    >
      <h2
        className="text-[10vw] font-extrabold leading-[0.95] tracking-tight sm:text-5xl md:text-6xl"
        style={{
          fontFamily: "'Fraunces', serif",
          fontWeight: 800,
          color: "#1E1710",
        }}
      >
        {fighter.name}
      </h2>

      <p
        className="mt-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#1E1710]/70"
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
        }}
      >
        {fighter.title} · {fighter.years}
      </p>

      <p
        className="mt-5 max-w-md text-sm leading-relaxed text-[#1E1710]/70 md:text-base"
        style={{
          fontFamily: "'Work Sans', sans-serif",
        }}
      >
        {fighter.description}
      </p>

      <p
        className="mt-4 text-lg font-semibold italic"
        style={{
          fontFamily: "'Fraunces', serif",
          color: "#7A1F1F",
          fontStyle: "italic",
        }}
      >
        “{fighter.quote}”
      </p>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Intro                                                              */
/* ------------------------------------------------------------------ */

function IntroBlock({
  fontStyles,
}: {
  fontStyles: string;
}) {
  return (
    <section
      aria-label="Freedom Fighters introduction"
      className="flex h-[50vh] w-full flex-col items-center justify-center gap-9 bg-[#F5EFE0] px-9 text-center text-[#1E1710] md:px-16"
    >
      <style>{fontStyles}</style>

      <h1
        className="max-w-5xl text-6xl leading-[1.05] tracking-tight sm:text-7xl md:text-8xl"
        style={{
          fontFamily: "'Fraunces', serif",
          fontWeight: 800,
        }}
      >
        Those Who Paid the{" "}
        <span style={{ color: "#7A1F1F" }}>Price</span>
      </h1>

      <p
        className="max-w-xl text-sm leading-relaxed text-[#1E1710]/70 md:text-base"
        style={{
          fontFamily: "'Work Sans', sans-serif",
        }}
      >
        Freedom was never given — it was won, one life at a time.
        These are a few of the men and women who staked everything
        they had so that a nation could begin.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* CTA                                                                */
/* ------------------------------------------------------------------ */

function OutroBlock({
  fontStyles,
}: {
  fontStyles: string;
}) {
  return (
    <section
      aria-label="Freedom Fighters call to action"
      className="flex w-full flex-col items-center justify-center gap-4 bg-[#F5EFE0] px-6 py-20 text-center text-[#1E1710]"
    >
      <style>{fontStyles}</style>

      <p
        className="max-w-xl text-sm leading-relaxed text-[#1E1710]/60"
        style={{
          fontFamily: "'Work Sans', sans-serif",
        }}
      >
        Their stories did not end with them.
        <br />
        They became a part of ours.
      </p>

      <Link
        href="/FreedomFighter"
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
          Meet Every Freedom Fighter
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
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Main component                                                     */
/* ------------------------------------------------------------------ */

export default function FreedomFightersSection({
  fighters = DEFAULT_FIGHTERS,
  images,
}: {
  fighters?: Fighter[];
  images?: string[];
}) {
  const resolvedFighters = useMemo(
    () =>
      images
        ? fighters.map((f, i) =>
            images[i]
              ? {
                  ...f,
                  image: images[i],
                }
              : f
          )
        : fighters,
    [fighters, images]
  );

  const sectionRef = useRef<HTMLElement | null>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  const progress = useMotionValue(0);

  const [activeIndex, setActiveIndex] = useState(0);

  const reducedMotion = usePrefersReducedMotion();

  const total = resolvedFighters.length;

  const barScaleX = useTransform(progress, (v) => v);

  /* ---------------------------------------------------------------- */
  /* Active fighter                                                   */
  /* ---------------------------------------------------------------- */

  useEffect(() => {
    if (!total) return;

    const step = 1 / total;

    const unsub = progress.on("change", (v) => {
      const idx = Math.min(
        total - 1,
        Math.max(0, Math.floor(v / step))
      );

      setActiveIndex((prev) =>
        prev !== idx ? idx : prev
      );
    });

    return unsub;
  }, [progress, total]);

  /* ---------------------------------------------------------------- */
  /* GSAP ScrollTrigger                                               */
  /* ---------------------------------------------------------------- */

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current || !total) {
        return;
      }

      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: `+=${total * 100}%`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,

        onUpdate: (self) => {
          progress.set(self.progress);
        },
      });

      stRef.current = trigger;

      return () => {
        trigger.kill();
        stRef.current = null;
      };
    },
    {
      scope: sectionRef,
      dependencies: [reducedMotion, total],
      revertOnUpdate: true,
    }
  );

  /* ---------------------------------------------------------------- */
  /* Jump to fighter                                                  */
  /* ---------------------------------------------------------------- */

  const jumpTo = (index: number) => {
    const st = stRef.current;

    if (!st) return;

    const target =
      st.start +
      (index / total) *
        (st.end - st.start);

    gsap.to(window, {
      duration: 1,
      scrollTo: {
        y: target + 1,
      },
      ease: "power2.inOut",
    });
  };

  const active =
    resolvedFighters[activeIndex] ??
    resolvedFighters[0];

  /* ---------------------------------------------------------------- */
  /* Fonts                                                             */
  /* ---------------------------------------------------------------- */

  const fontStyles = useMemo(
    () => `
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500&family=Work+Sans:wght@400;500&family=IBM+Plex+Mono:wght@400;500&display=swap');
    `,
    []
  );

  /* ---------------------------------------------------------------- */
  /* Empty state                                                       */
  /* ---------------------------------------------------------------- */

  if (!total) {
    return null;
  }

  /* ---------------------------------------------------------------- */
  /* Reduced motion                                                    */
  /* ---------------------------------------------------------------- */

  if (reducedMotion) {
    return (
      <>
        <IntroBlock fontStyles={fontStyles} />

        <StackedFallback
          fighters={resolvedFighters}
          fontStyles={fontStyles}
        />

        <OutroBlock fontStyles={fontStyles} />
      </>
    );
  }

  /* ---------------------------------------------------------------- */
  /* Render                                                             */
  /* ---------------------------------------------------------------- */

  return (
    <>
      <IntroBlock fontStyles={fontStyles} />

      <section
        ref={sectionRef}
        aria-label="Freedom Fighters"
        className="relative h-screen w-full overflow-hidden bg-[#F5EFE0] text-[#1E1710]"
      >
        <style>{fontStyles}</style>

        {/* Portrait stack */}

        <div className="absolute inset-0">
          {resolvedFighters.map((fighter, index) => (
            <PortraitLayer
              key={fighter.name}
              fighter={fighter}
              index={index}
              total={total}
              progress={progress}
              isLast={index === total - 1}
            />
          ))}
        </div>

        {/* Desktop timeline */}

        <div className="absolute right-8 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-5 lg:right-16 lg:flex">
          <div
            className="relative w-px bg-[#1E1710]/20"
            style={{
              height: `${(total - 1) * 3.25}rem`,
            }}
          >
            <motion.span
              aria-hidden
              className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_10px_currentColor]"
              style={{
                top: useTransform(
                  progress,
                  [0, 1],
                  ["0%", "100%"]
                ),
                backgroundColor: active.accent,
                color: active.accent,
              }}
            />
          </div>

          <div
            className="absolute right-6 flex flex-col items-center gap-0"
            style={{
              height: `${(total - 1) * 3.25}rem`,
            }}
          >
            {resolvedFighters.map((fighter, index) => (
              <button
                key={fighter.name}
                type="button"
                onClick={() => jumpTo(index)}
                aria-current={
                  index === activeIndex
                }
                aria-label={`Jump to ${fighter.name}`}
                className={`flex h-[3.25rem] items-center text-[10px] font-bold tracking-[0.2em] text-[#1E1710] transition-opacity duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  index === activeIndex
                    ? "opacity-100"
                    : "opacity-35 hover:opacity-70"
                }`}
                style={{
                  fontFamily:
                    "'IBM Plex Mono', monospace",
                }}
              >
                {pad(index + 1)}
              </button>
            ))}
          </div>
        </div>

        {/* Copy */}

        <div className="relative z-10 flex h-full flex-col justify-end gap-4 p-6 pb-14 sm:p-10 md:max-w-xl md:justify-center md:p-16">
          <div className="relative min-h-[260px] md:min-h-[300px]">
            {resolvedFighters.map((fighter, index) => (
              <TextLayer
                key={fighter.name}
                fighter={fighter}
                index={index}
                total={total}
                progress={progress}
                isLast={index === total - 1}
              />
            ))}
          </div>

          <div className="mt-6 h-[3px] w-40 overflow-hidden rounded-full bg-[#1E1710]/10">
            <motion.div
              className="h-full rounded-full"
              style={{
                scaleX: barScaleX,
                transformOrigin: "left",
                backgroundColor: "#D9720A",
              }}
            />
          </div>

          <span
            className="mt-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#1E1710] opacity-60 lg:hidden"
            style={{
              fontFamily:
                "'IBM Plex Mono', monospace",
            }}
          >
            Keep scrolling
          </span>
        </div>
      </section>

      <OutroBlock fontStyles={fontStyles} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Reduced motion fallback                                            */
/* ------------------------------------------------------------------ */

function StackedFallback({
  fighters,
  fontStyles,
}: {
  fighters: Fighter[];
  fontStyles: ReactNode;
}) {
  return (
    <section
      aria-label="Freedom Fighters"
      className="flex flex-col gap-16 bg-[#F5EFE0] px-6 py-20 text-[#1E1710] md:px-16"
    >
      <style>{fontStyles as string}</style>

      {fighters.map((fighter) => (
        <motion.div
          key={fighter.name}
          initial={{
            opacity: 0,
            y: 24,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.4,
          }}
          transition={{
            duration: 0.5,
          }}
          className="max-w-xl"
        >
          <h2
            className="mt-2 text-4xl font-extrabold tracking-tight"
            style={{
              fontFamily:
                "'Fraunces', serif",
              fontWeight: 800,
            }}
          >
            {fighter.name}
          </h2>

          <p
            className="mt-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#1E1710]/70"
            style={{
              fontFamily:
                "'IBM Plex Mono', monospace",
            }}
          >
            {fighter.title} · {fighter.years}
          </p>

          <p
            className="mt-4 text-sm leading-relaxed text-[#1E1710]/70"
            style={{
              fontFamily:
                "'Work Sans', sans-serif",
            }}
          >
            {fighter.description}
          </p>

          <p
            className="mt-3 text-lg font-semibold italic"
            style={{
              fontFamily:
                "'Fraunces', serif",
              color: "#7A1F1F",
            }}
          >
            “{fighter.quote}”
          </p>
        </motion.div>
      ))}
    </section>
  );
}