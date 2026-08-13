"use client";
import React, { useLayoutEffect, useRef } from "react";
import { motion, type Easing } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { satoshiLight, satoshiRegular, spectralBridgeRegular } from "@/font/font";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const easeOut: Easing = [0.16, 1, 0.3, 1];

// ---- palette (tricolor-inspired, cream base) ----
const CREAM = "#F5EFE0";
const INK = "#1E1710"; // primary dark text
const SAFFRON = "#D9720A"; // deepened for AA contrast on cream
const GREEN = "#0F7B3D"; // Indian-flag green, secondary accent

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: easeOut },
  }),
};

// word-by-word cinematic reveal for the question
const wordReveal = {
  hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, delay, ease: easeOut },
  }),
};

const headline = ["Who", "gave", "us", "this", "freedom?"];

const milestones = [
  {
    year: "1857",
    title: "First War of Independence",
    note: "The revolt that first shook colonial rule. Sepoys rose against the East India Company, and for the first time, a scattered idea of resistance began to feel like one nation.",
    image: "/Journey/first-war.png",
  },
  {
    year: "1885",
    title: "Indian National Congress",
    note: "A political voice begins to organize. What started as a modest gathering of reformers slowly grew into the platform that would carry the demand for self-rule for decades.",
    image: "/Journey/congress.png",
  },
  {
    year: "1905",
    title: "Partition of Bengal",
    note: "An attempt to divide a people along religious lines instead united them. The Swadeshi movement was born here, turning boycott and self-reliance into tools of protest.",
    image: "/Journey/first-war.png",
  },
  {
    year: "1919",
    title: "Jallianwala Bagh",
    note: "A wound that hardened the will to be free. Hundreds gathered peacefully were met with gunfire, and the silence that followed spoke louder than any speech ever could.",
    image: "/Journey/jb-incident.png",
  },
  {
    year: "1930",
    title: "Dandi March",
    note: "Salt becomes a symbol of defiance. A 240-mile walk to the sea showed the world that freedom didn't need weapons — just the will of ordinary people who kept walking.",
    image: "/Journey/dandiMarch.png",
  },
  {
    year: "1935",
    title: "Government of India Act",
    note: "A cautious step toward self-governance was offered by the colonial government, yet it only sharpened the demand for something the Act never truly gave: complete freedom.",
    image: "/Journey/congress.png",
  },
  {
    year: "1942",
    title: "Quit India Movement",
    note: "The final call — Do or Die. Every corner of the country answered at once, and the message to the empire was no longer a request. It was a deadline.",
    image: "/Journey/quitIndia.png",
  },
  {
    year: "1947",
    title: "Independence",
    note: "Two centuries end at midnight. A flag rises over a country that is finally its own, carrying forward every voice, every march, and every sacrifice that led to this hour.",
    image: "/Journey/independence.png",
  },
];

function Introduction() {
  const timelineSectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = timelineSectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const getScrollDistance = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      const cards = gsap.utils.toArray<HTMLElement>(".timeline-card");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.3 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: "left 85%",
              end: "left 45%",
              scrub: true,
            },
          }
        );
      });
    }, timelineSectionRef);

    // Any layout change to the track (images, fonts, breakpoint change,
    // content reflow) recalculates ScrollTrigger's pin distance so the
    // pin never runs out before the track has fully scrolled.
    const resizeObserver = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });
    resizeObserver.observe(track);

    // Fonts swapping in can change nothing here (widths are fixed), but
    // this is a cheap safety net in case wrapping elsewhere shifts things.
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);

    // one more refresh after the first paint settles, belt-and-braces
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
      resizeObserver.disconnect();
      // kill every ScrollTrigger this context created (including the pin-spacer)
      // BEFORE React tries to unmount/reconcile the DOM
      ctx.revert();
    };
  }, []);

  return (
    <div style={{ backgroundColor: CREAM }}>
      {/* HERO — question first, then the flowing subline */}
      <section
        className="relative w-full overflow-hidden pt-32 pb-16 sm:pt-28 sm:pb-12 px-6 2xl:px-10"
        style={{ backgroundColor: CREAM }}
      >
        <div className="relative max-w-4xl mx-auto">
          {/* EYEBROW */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
            custom={0}
            variants={fadeUp}
            className="flex items-center justify-center gap-3 mb-14"
          >
            <span className="w-8 h-px" style={{ backgroundColor: `${SAFFRON}99` }} />
            <span
              className={`${satoshiRegular.className} text-[13px] sm:text-[14px] uppercase tracking-[0.35em] font-semibold`}
              style={{ color: SAFFRON }}
            >
              हमारी कहानी
            </span>
            <span className="w-8 h-px" style={{ backgroundColor: `${SAFFRON}99` }} />
          </motion.div>

          {/* HINDI WORD — small, quiet, above the question */}
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
            custom={0.05}
            variants={fadeUp}
            className={`${satoshiLight.className} text-center text-[17px] sm:text-[19px] tracking-[0.25em] mb-8`}
            style={{ color: `${INK}66` }}
          >
            स्वतंत्रता — आज़ादी
          </motion.p>

          {/* THE ONE QUESTION — word-by-word cinematic reveal, maximum focus */}
          <h1
            className={`${spectralBridgeRegular.className} font-bold text-center text-[13vw] sm:text-[8vw] md:text-[6vw] leading-[1.15] flex flex-wrap justify-center gap-x-[0.3em]`}
            style={{ color: INK }}
          >
            {headline.map((word, i) => (
              <motion.span
                key={word + i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.6 }}
                custom={0.2 + i * 0.12}
                variants={wordReveal}
                className="inline-block"
                style={word === "freedom?" ? { color: SAFFRON } : undefined}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* FLOWING SUBLINE — sits under the question, capped at 50vw */}
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
            custom={1.0}
            variants={fadeUp}
            className={`${satoshiRegular.className} mt-8 max-w-[85vw] sm:max-w-[65vw] md:max-w-[52vw] mx-auto text-center text-[17px] sm:text-[19px] md:text-[21px] leading-[1.8]`}
            style={{ color: `${INK}99` }}
          >
            Not one person, not one war, not one moment — but two centuries of ordinary people who refused to stay silent.
          </motion.p>
        </div>
      </section>

      {/* HORIZONTAL PINNED TIMELINE */}
      <section
        ref={timelineSectionRef}
        className="relative w-full h-screen overflow-hidden"
        style={{ backgroundColor: CREAM }}
      >
        <div
          ref={trackRef}
          className="absolute top-1/2 left-0 -translate-y-1/2 flex items-center gap-32 sm:gap-40 pl-[10vw] pr-[20vw] will-change-transform"
        >
          {milestones.map((m) => (
            <div
              key={m.year}
              className="timeline-card flex flex-col items-center shrink-0 w-[280px] sm:w-[340px]"
            >
              <div
                className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-2 mb-8 shadow-[0_20px_45px_-20px_rgba(30,23,16,0.35)]"
                style={{ borderColor: `${SAFFRON}99` }}
              >
                <img
                  src={m.image}
                  alt={m.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <span
                className={`${spectralBridgeRegular.className} font-bold text-[9vw] sm:text-[3.2vw] md:text-[2.2vw]`}
                style={{ color: SAFFRON }}
              >
                {m.year}
              </span>
              <h3
                className={`${satoshiRegular.className} font-semibold mt-4 text-[19px] sm:text-[21px] text-center leading-snug`}
                style={{ color: INK }}
              >
                {m.title}
              </h3>
              <p
                className={`${satoshiLight.className} mt-3 text-[17px] sm:text-[18px] leading-[1.65] text-center max-w-[300px]`}
                style={{ color: `${INK}88` }}
              >
                {m.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA — full journey button, right after the timeline */}
      <section
        className="relative w-full overflow-hidden pt-16 pb-24 px-6 flex flex-col items-center"
        style={{ backgroundColor: CREAM }}
      >
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.8 }}
          custom={0}
          variants={fadeUp}
          className="h-[2px] w-16 rounded-full mb-10"
          style={{ backgroundColor: `${GREEN}80` }}
        />

        <motion.button
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          custom={0.15}
          variants={fadeUp}
          whileHover="hover"
          animate="rest"
          className={`${spectralBridgeRegular.className} font-semibold group relative inline-flex items-center gap-4 rounded-full px-12 py-6 text-[17px] sm:text-[19px] cursor-pointer overflow-hidden`}
          style={{
            backgroundColor: INK,
            color: CREAM,
            boxShadow: `0 25px 50px -20px ${INK}80, 0 0 0 1px ${SAFFRON}33`,
          }}
        >
          {/* sweeping tricolor sheen on hover */}
          <motion.span
            aria-hidden
            className="absolute inset-0 -z-0"
            style={{
              background: `linear-gradient(100deg, transparent 20%, ${SAFFRON}33 45%, #ffffff22 55%, ${GREEN}33 70%, transparent 85%)`,
            }}
            variants={{
              rest: { x: "-120%" },
              hover: { x: "120%" },
            }}
            transition={{ duration: 0.9, ease: easeOut }}
          />

          <span className="relative z-10">See The Full Journey</span>
          <motion.svg
            variants={{ rest: { x: 0, scale: 1 }, hover: { x: 5, scale: 1.1 } }}
            transition={{ duration: 0.3, ease: easeOut }}
            className="relative z-10 w-5 h-5"
            style={{ color: SAFFRON }}
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.button>
      </section>

      {/* STATS */}

    </div>
  );
}

export default Introduction;