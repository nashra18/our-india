"use client";

import { motion, type Easing } from "framer-motion";
import {
  satoshiLight,
  satoshiRegular,
  satoshiMedium,
  rigata,
} from "../../font/font";
import Link from "next/link";

/* ========================================================================= */
/* PALETTE                                                                   */
/* ========================================================================= */

const CREAM = "#F5EFE0";
const INK = "#1E1710";
const SAFFRON = "#D9720A";
const GREEN = "#0F7B3D";

const easeOut: Easing = [0.16, 1, 0.3, 1];

/*
 * IMPORTANT:
 * motion(Link) ko JSX ke andar directly use nahi karna.
 * Pehle motion component create karo.
 */
const MotionLink = motion(Link);

/* ========================================================================= */
/* DATA                                                                      */
/* ========================================================================= */

const quotes = [
  {
    number: "01",
    name: "Mahatma Gandhi",
    years: "1869 - 1948",
    quote: "Be the change that you wish to see in the world.",
  },
  {
    number: "02",
    name: "Mahatma Gandhi",
    years: "1869 - 1948",
    quote:
      "The best way to find yourself is to lose yourself in the service of others.",
  },
  {
    number: "03",
    name: "Bhagat Singh",
    years: "1907 - 1931",
    quote: "The aim of life is to develop the mind harmoniously.",
  },
  {
    number: "04",
    name: "Dr. B. R. Ambedkar",
    years: "1891 - 1956",
    quote:
      "Cultivation of mind should be the ultimate aim of human existence.",
  },
  {
    number: "05",
    name: "Dr. B. R. Ambedkar",
    years: "1891 - 1956",
    quote: "Educate, agitate, organize.",
  },
  {
    number: "06",
    name: "Rabindranath Tagore",
    years: "1861 - 1941",
    quote:
      "Where the mind is without fear and the head is held high.",
  },
  {
    number: "07",
    name: "Swami Vivekananda",
    years: "1863 - 1902",
    quote:
      "Arise, awake, and do not stop until the goal is reached.",
  },
  {
    number: "08",
    name: "Swami Vivekananda",
    years: "1863 - 1902",
    quote: "They alone live who live for others.",
  },
  {
    number: "09",
    name: "Sarojini Naidu",
    years: "1879 - 1949",
    quote:
      "A country's greatness lies in its ideals of love and sacrifice.",
  },
  {
    number: "10",
    name: "Subhas Chandra Bose",
    years: "1897 - 1945",
    quote:
      "One individual may die for an idea, but that idea will live forever.",
  },
  {
    number: "11",
    name: "Jawaharlal Nehru",
    years: "1889 - 1964",
    quote:
      "Failure comes only when we forget our ideals and objectives.",
  },
  {
    number: "12",
    name: "Maulana Abul Kalam Azad",
    years: "1888 - 1958",
    quote:
      "We must learn to live together as brothers.",
  },
  {
    number: "13",
    name: "Mahatma Gandhi",
    years: "1869 - 1948",
    quote:
      "In a gentle way, you can shake the world.",
  },
  {
    number: "14",
    name: "Mahatma Gandhi",
    years: "1869 - 1948",
    quote:
      "Strength comes from an indomitable will.",
  },
  {
    number: "15",
    name: "Bhagat Singh",
    years: "1907 - 1931",
    quote:
      "Revolution is an inalienable right of mankind.",
  },
  {
    number: "16",
    name: "Dr. B. R. Ambedkar",
    years: "1891 - 1956",
    quote:
      "Life should be great rather than long.",
  },
  {
    number: "17",
    name: "Rabindranath Tagore",
    years: "1861 - 1941",
    quote:
      "You cannot cross the sea merely by standing and staring at the water.",
  },
  {
    number: "18",
    name: "Swami Vivekananda",
    years: "1863 - 1902",
    quote:
      "They alone live who live for others.",
  },
  {
    number: "19",
    name: "Sarojini Naidu",
    years: "1879 - 1949",
    quote:
      "We want sincerity in motive, courage in speech and earnestness in action.",
  },
  {
    number: "20",
    name: "Mahatma Gandhi",
    years: "1869 - 1948",
    quote:
      "Live as if you were to die tomorrow. Learn as if you were to live forever.",
  },
];

/* ========================================================================= */
/* QUOTE CARD                                                                */
/* ========================================================================= */

function QuoteCard({
  quote,
}: {
  quote: (typeof quotes)[number];
}) {
  const accent = Number(quote.number) % 2 === 0 ? GREEN : SAFFRON;

  return (
    <motion.article
      whileHover={{
        y: -4,
      }}
      transition={{
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1],
      }}
      className="
        group
        relative
        flex
        h-[160px]
        w-[205px]
        shrink-0
        flex-col
        justify-between
        overflow-hidden
        rounded-2xl
        border
        p-4
        sm:h-[180px]
        sm:w-[225px]
        sm:p-4
        lg:h-[195px]
        lg:w-[245px]
        lg:p-5
        bg-amber-50
      "
      style={{
        // backgroundColor: "#",
        borderColor: `${accent}26`,
        boxShadow: `0 20px 40px -24px ${INK}40`,
      }}
    >
      {/* Left accent bar */}
      <div
        className="absolute left-0 top-0 h-full w-[3px]"
        style={{ backgroundColor: accent }}
      />

      {/* Ghost number */}

      <span
        aria-hidden
        className="
          pointer-events-none
          absolute
          -right-2
          -top-3
          select-none
          text-[75px]
          leading-none
          tracking-[-0.08em]
          sm:text-[90px]
        "
        style={{
          fontFamily: rigata.style.fontFamily,
          color: `${accent}1A`,
        }}
      >
        {quote.number}
      </span>

      {/* Top */}

      <div className="relative z-10 flex items-center justify-between">
        <span
          className="
            text-[7px]
            uppercase
            tracking-[0.3em]
          "
          style={{
            fontFamily: satoshiMedium.style.fontFamily,
            color: accent,
          }}
        >
          {quote.number}
        </span>

        <span
          className="
            text-[7px]
            uppercase
            tracking-[0.2em]
          "
          style={{
            fontFamily: satoshiLight.style.fontFamily,
            color: `${INK}40`,
          }}
        >
          {quote.years}
        </span>
      </div>

      {/* Quote */}

      <div className="relative z-10 flex flex-1 items-center py-2">
        <p
          className="
            text-[16px]
            leading-[1.05]
            tracking-[-0.035em]
            sm:text-[18px]
            lg:text-[20px]
          "
          style={{
            fontFamily: rigata.style.fontFamily,
            color: `${INK}E0`,
          }}
        >
          "{quote.quote}"
        </p>
      </div>

      {/* Author */}

      <div className="relative z-10">
        <p
          className="
            text-[7px]
            uppercase
            tracking-[0.25em]
            sm:text-[8px]
          "
          style={{
            fontFamily: satoshiMedium.style.fontFamily,
            color: `${INK}8C`,
          }}
        >
          {quote.name}
        </p>

        <div
          className="
            mt-1.5
            h-px
            w-5
            transition-all
            duration-500
            group-hover:w-9
          "
          style={{
            backgroundColor: `${accent}66`,
          }}
        />
      </div>

      {/* Hover line */}

      <div
        className="
          absolute
          bottom-0
          left-0
          h-px
          w-0
          transition-all
          duration-500
          group-hover:w-full
        "
        style={{
          backgroundColor: accent,
        }}
      />
    </motion.article>
  );
}
/* ========================================================================= */
/* MARQUEE                                                                   */
/* ========================================================================= */

function QuoteMarquee({
  items,
  reverse = false,
}: {
  items: typeof quotes;
  reverse?: boolean;
}) {
  /*
   * Same cards twice.
   * Second copy creates seamless loop.
   */

  const cards = [...items, ...items];

  return (
    <div
      className="
        relative
        w-full
        max-w-full
        overflow-hidden
      "
    >
      <motion.div
        initial={{
          x: reverse ? "-50%" : "0%",
        }}
        animate={{
          x: reverse ? ["-50%", "0%"] : ["0%", "-50%"],
        }}
        transition={{
          duration: 45,
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
        }}
        className="
          flex
          w-max
          shrink-0
          gap-2
          px-1
          py-1
          will-change-transform
        "
      >
        {cards.map((quote, index) => (
          <QuoteCard
            key={`${quote.number}-${index}`}
            quote={quote}
          />
        ))}
      </motion.div>

      {/* Left fade */}

      <div
        className="
          pointer-events-none
          absolute
          inset-y-0
          left-0
          z-20
          w-7
          sm:w-14
        "
        style={{
          background: `linear-gradient(
            to right,
            ${CREAM},
            transparent
          )`,
        }}
      />

      {/* Right fade */}

      <div
        className="
          pointer-events-none
          absolute
          inset-y-0
          right-0
          z-20
          w-7
          sm:w-14
        "
        style={{
          background: `linear-gradient(
            to left,
            ${CREAM},
            transparent
          )`,
        }}
      />
    </div>
  );
}

/* ========================================================================= */
/* MAIN COMPONENT                                                            */
/* ========================================================================= */

export default function WhatTheyTaughtUs() {
  const firstRow = quotes.slice(0, 10);
  const secondRow = quotes.slice(10, 20);

  return (
    <section
      className="
        relative
        min-h-screen
        w-full
        max-w-[100vw]
        overflow-hidden
        py-24
        sm:py-32
        lg:py-40
      "
      style={{
        backgroundColor: CREAM,
        color: INK,
        fontFamily: satoshiRegular.style.fontFamily,
      }}
    >
      {/* ================================================================= */}
      {/* BACKGROUND                                                        */}
      {/* ================================================================= */}

      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          left-1/2
          top-[30%]
          -translate-x-1/2
          whitespace-nowrap
        "
      >
        <span
          className="
            text-[25vw]
            leading-none
            tracking-[-0.1em]
          "
          style={{
            fontFamily: rigata.style.fontFamily,
            color: `${INK}06`,
          }}
        >
          INDIA
        </span>
      </div>

      {/* ================================================================= */}
      {/* HEADING                                                           */}
      {/* ================================================================= */}

      <div
        className="
          relative
          z-10
          mx-auto
          flex
          max-w-5xl
          flex-col
          items-center
          px-6
          text-center
        "
      >
        <motion.div
          initial={{
            opacity: 0,
            y: 15,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="
            mb-6
            flex
            items-center
            justify-center
            gap-3
          "
        >
          <span
            className="h-px w-6"
            style={{
              backgroundColor: `${SAFFRON}99`,
            }}
          />

          <p
            className="
              text-[8px]
              uppercase
              tracking-[0.4em]
            "
            style={{
              fontFamily: satoshiMedium.style.fontFamily,
              color: SAFFRON,
            }}
          >
            Reflections / 1947 - 2026
          </p>

          <span
            className="h-px w-6"
            style={{
              backgroundColor: `${SAFFRON}99`,
            }}
          />
        </motion.div>

        <motion.h2
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            text-[clamp(3.8rem,9vw,8rem)]
            leading-[0.78]
            tracking-[-0.08em]
          "
          style={{
            fontFamily: rigata.style.fontFamily,
            color: INK,
          }}
        >
          What they
          <br />
          <span
            style={{
              color: SAFFRON,
            }}
          >
            taught us.
          </span>
        </motion.h2>

        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
            delay: 0.15,
          }}
          className="
            mt-8
            max-w-xl
            text-sm
            leading-[1.8]
            sm:text-base
          "
          style={{
            fontFamily: satoshiLight.style.fontFamily,
            color: `${INK}73`,
          }}
        >
          They taught us how to dream of freedom,
          <br className="hidden sm:block" />
          but also how to live worthy of it -
          <br className="hidden sm:block" />
          with courage, kindness, equality and purpose.
        </motion.p>
      </div>

      {/* ================================================================= */}
      {/* CONTINUOUS QUOTES                                                 */}
      {/* ================================================================= */}

      <div
        className="
          relative
          z-10
          mt-20
          flex
          w-full
          flex-col
          gap-1
          sm:mt-28
          sm:gap-2
        "
      >
        <QuoteMarquee items={firstRow} />

        <QuoteMarquee
          items={secondRow}
          reverse
        />
      </div>

      {/* ================================================================= */}
      {/* FINAL MESSAGE                                                     */}
      {/* ================================================================= */}

      <div
        className="
          relative
          z-10
          mx-auto
          mt-28
          flex
          max-w-3xl
          flex-col
          items-center
          px-6
          text-center
          sm:mt-36
        "
      >
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
            amount: 0.8,
          }}
          variants={{
            hidden: {
              opacity: 0,
              y: 20,
            },
            show: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.8,
              },
            },
          }}
          className="
            mb-10
            h-[2px]
            w-16
            rounded-full
          "
          style={{
            backgroundColor: `${GREEN}80`,
          }}
        />

        <motion.h3
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            text-[clamp(2.7rem,5.5vw,5.5rem)]
            leading-[0.88]
            tracking-[-0.06em]
          "
          style={{
            fontFamily: rigata.style.fontFamily,
            color: INK,
          }}
        >
          How should
          <br />
          we live{" "}
          <span
            style={{
              color: SAFFRON,
            }}
          >
            now?
          </span>
        </motion.h3>

        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
            delay: 0.15,
          }}
          className="
            mt-7
            max-w-lg
            text-sm
            leading-[1.9]
            sm:text-base
          "
          style={{
            fontFamily: satoshiLight.style.fontFamily,
            color: `${INK}66`,
          }}
        >
          Perhaps by carrying forward what they believed in:
          <br className="hidden sm:block" />
          the courage to question, the strength to stand,
          <br className="hidden sm:block" />
          and the kindness to build a better tomorrow.
        </motion.p>

        {/* ================================================================= */}
        {/* CTA BUTTON                                                        */}
        {/* ================================================================= */}

        <MotionLink
          href="/Lesson"
          initial="hidden"
          animate="rest"
          whileInView="show"
          whileHover="hover"
          viewport={{
            once: true,
            amount: 0.6,
          }}
          variants={{
            hidden: {
              opacity: 0,
              y: 15,
            },
            show: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.7,
                delay: 0.3,
                ease: easeOut,
              },
            },
            rest: {},
            hover: {},
          }}
          className="
            group
            relative
            mt-10
            inline-flex
            items-center
            gap-4
            overflow-hidden
            rounded-full
            px-10
            py-5
            text-[15px]
            cursor-pointer
            sm:text-base
          "
          style={{
            backgroundColor: INK,
            color: CREAM,
            fontFamily: satoshiMedium.style.fontFamily,
            boxShadow: `
              0 25px 50px -20px ${INK}80,
              0 0 0 1px ${SAFFRON}33
            `,
          }}
        >
          {/* ============================================================= */}
          {/* TRICOLOR SHEEN                                                */}
          {/* ============================================================= */}

          <motion.span
            aria-hidden
            className="
              pointer-events-none
              absolute
              inset-0
              z-0
            "
            style={{
              background: `
                linear-gradient(
                  100deg,
                  transparent 20%,
                  ${SAFFRON}33 45%,
                  #ffffff22 55%,
                  ${GREEN}33 70%,
                  transparent 85%
                )
              `,
            }}
            variants={{
              rest: {
                x: "-120%",
              },
              hover: {
                x: "120%",
              },
            }}
            transition={{
              duration: 0.9,
              ease: easeOut,
            }}
          />

          {/* ============================================================= */}
          {/* TEXT                                                           */}
          {/* ============================================================= */}

          <span
            className="
              relative
              z-10
              text-[9px]
              uppercase
              tracking-[0.3em]
            "
          >
            Carry it forward
          </span>

          {/* ============================================================= */}
          {/* ARROW                                                          */}
          {/* ============================================================= */}

          <motion.span
            variants={{
              rest: {
                x: 0,
              },
              hover: {
                x: 5,
              },
            }}
            transition={{
              duration: 0.3,
              ease: easeOut,
            }}
            className="
              relative
              z-10
              text-base
            "
            style={{
              color: SAFFRON,
            }}
          >
            →
          </motion.span>
        </MotionLink>
      </div>

      {/* ================================================================= */}
      {/* FOOTER                                                            */}
      {/* ================================================================= */}

      <div
        className="
          relative
          z-10
          mt-20
          flex
          justify-between
          px-6
          text-[8px]
          uppercase
          tracking-[0.3em]
          sm:px-10
          lg:px-16
        "
        style={{
          color: `${INK}40`,
        }}
      >
        <span>Voices / Values / Legacy</span>

        <span
          style={{
            color: SAFFRON,
          }}
        >
          1947 - 2026
        </span>
      </div>
    </section>
  );
}