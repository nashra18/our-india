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
const INK = "#1E1710";
const SAFFRON = "#D9720A";
const GREEN = "#0F7B3D";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: easeOut },
  }),
};

const wordReveal = {
  hidden: { opacity: 0, y: 20 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: easeOut },
  }),
};

const headline = ["Every", "step", "had", "a", "price."];

// -------- single consistent shape + tint for every card --------
const IMAGE_SHAPE = {
  clipPath: "polygon(12% 0%, 100% 0%, 100% 88%, 88% 100%, 0% 100%, 0% 12%)", // cut corners
  tint: `${SAFFRON}1F`,
};

// -------- full freedom-movement timeline --------
const milestones = [
  {
    year: "1757–1856",
    title: "British Control",
    note: "A trading company slowly turns into an empire. Through wars, treaties, and annexations, the East India Company tightens its grip over the subcontinent.",
    image: "/history/historyarrival.png",
  },
  {
    year: "1857",
    title: "First War of Independence",
    note: "Sepoys rise against the East India Company. For the first time, scattered resistance begins to feel like one nation fighting back.",
    image: "/history/historyfirst.png",
  },
  {
    year: "1885",
    title: "Indian National Congress",
    note: "A modest gathering of reformers grows into the platform that would carry the demand for self-rule for the next six decades.",
    image: "/Journey/congress.png",
  },
  {
    year: "1905",
    title: "Bengal Partition",
    note: "An attempt to divide Bengal along religious lines instead unites it, sparking outrage across the country.",
    image: "/history/historybengal.png",
  },
  // {
  //   year: "1905",
  //   title: "Swadeshi",
  //   note: "Boycott and self-reliance become tools of protest, as foreign cloth is burned and local industry is championed.",
  //   image: "/Journey/congress.png",
  // },
  {
    year: "1915",
    title: "Gandhi Returns",
    note: "Mohandas Gandhi returns from South Africa, bringing with him a new method of resistance — satyagraha.",
    image: "/history/historygandhiji.png",
  },
  {
    year: "1916",
    title: "Lucknow Pact / Home Rule",
    note: "Congress and the Muslim League unite on a common charter, while Home Rule Leagues push the demand for self-governance.",
    image: "/history/historyhomerule.png",
  },
  {
    year: "1917",
    title: "Champaran",
    note: "Gandhi's first satyagraha on Indian soil. Indigo farmers in Bihar find their voice against forced cultivation.",
    image: "/history/historychamparan.png",
  },
  // {
  //   year: "1918",
  //   title: "Kheda & Ahmedabad",
  //   note: "Peasants and mill workers test satyagraha in new ground, proving the method could travel beyond one district.",
  //   image: "/Journey/dandiMarch.png",
  // },
  {
    year: "1919",
    title: "Rowlatt Act",
    note: "Emergency powers without trial provoke nationwide anger, uniting Indians across regions in protest.",
    image: "/history/historyrowlatt.png",
  },
  {
    year: "1919",
    title: "Jallianwala Bagh",
    note: "Hundreds gathered peacefully are met with gunfire. The silence that follows speaks louder than any speech.",
    image: "/history/historyjallianwalabagh.png",
  },
  {
    year: "1919–24",
    title: "Khilafat",
    note: "Hindus and Muslims march together, joining the Khilafat cause with the freedom struggle in rare, powerful unity.",
    image: "/history/khilafat.png",
  },
  {
    year: "1920–22",
    title: "Non-Cooperation",
    note: "Titles are returned, schools boycotted, foreign goods burned. Millions withdraw their cooperation from the empire.",
    image: "/history/non-coperation.png",
  },
  // {
  //   year: "1920s",
  //   title: "Oudh & Rae Bareli",
  //   note: "Peasant movements in the United Provinces demand relief from exploitative landlords, feeding into the wider struggle.",
  //   image: "/Journey/dandiMarch.png",
  // },
  {
    year: "1922",
    title: "Chauri Chaura",
    note: "A violent clash leaves policemen dead. Gandhi halts the Non-Cooperation Movement, unwilling to let freedom be built on violence.",
    image: "/history/historychaurichauri.png",
  },
  {
    year: "1925",
    title: "Kakori",
    note: "Revolutionaries loot a train carrying government funds, choosing armed resistance as their answer to colonial rule.",
    image: "/history/railway.png",
  },
  {
    year: "1928",
    title: "Simon Commission",
    note: "An all-British commission arrives to decide India's future without a single Indian on it. The country answers with 'Go Back Simon.'",
    image: "/Journey/quitIndia.png",
  },
  {
    year: "1928–31",
    title: "Bhagat Singh",
    note: "A young revolutionary's actions and eventual execution turn him into a symbol of fearless sacrifice for the youth of India.",
    image: "/history/historybhagat.png",
  },
  {
    year: "1929",
    title: "Purna Swaraj",
    note: "Congress declares complete independence as its goal, raising the tricolor on the banks of the Ravi at midnight.",
    image: "/history/swaraj.png",
  },
  {
    year: "1930",
    title: "Salt Satyagraha",
    note: "A 240-mile walk to the sea shows the world that freedom needs no weapons — only the will of ordinary people who keep walking.",
    image: "/history/historysalt.jpg",
  },
  {
    year: "1942",
    title: "Quit India",
    note: "The final call — Do or Die. Every corner of the country answers at once; the message to the empire is no longer a request.",
    image: "/history/historyquit.png",
  },
  // {
  //   year: "1943–44",
  //   title: "Azad Hind / INA",
  //   note: "Subhas Chandra Bose forms the Indian National Army, fighting for freedom from outside the country's borders.",
  //   image: "/Journey/quitIndia.png",
  // },
  {
    year: "1944",
    title: "\u201CDelhi Chalo\u201D",
    note: "Netaji's rallying cry sends the INA marching toward Delhi, carrying the dream of a free India across battlefields.",
    image: "/history/historydelhichalo.png",
  },
  {
    year: "1947",
    title: "Independence",
    note: "Two centuries end at midnight. A flag rises over a country that is finally its own, carrying forward every voice, every march, every sacrifice.",
    image: "/Journey/independence.png",
  },
];

function FreedomJourney() {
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

    const resizeObserver = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });
    resizeObserver.observe(track);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);

    const t = setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
      resizeObserver.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <div style={{ backgroundColor: CREAM }}>
      {/* HERO */}
      <section
        className="relative w-full overflow-hidden pt-32 pb-16 sm:pt-28 sm:pb-12 px-6 2xl:px-10"
        style={{ backgroundColor: CREAM }}
      >
        <div className="relative max-w-4xl mx-auto">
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
              पूरी यात्रा
            </span>
            <span className="w-8 h-px" style={{ backgroundColor: `${SAFFRON}99` }} />
          </motion.div>

          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
            custom={0.05}
            variants={fadeUp}
            className={`${satoshiLight.className} text-center text-[17px] sm:text-[19px] tracking-[0.25em] mb-8`}
            style={{ color: `${INK}66` }}
          >
            १७५७ — १९४७
          </motion.p>

          <h1
            className={`${spectralBridgeRegular.className} font-bold text-center text-[12vw] sm:text-[7vw] md:text-[5vw] leading-[1.15] flex flex-wrap justify-center gap-x-[0.3em]`}
            style={{ color: INK }}
          >
            {headline.map((word, i) => (
              <motion.span
                key={word + i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.6 }}
                custom={0.15 + i * 0.08}
                variants={wordReveal}
                className="inline-block"
                style={word === "price." ? { color: SAFFRON } : undefined}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
            custom={1.0}
            variants={fadeUp}
            className={`${satoshiRegular.className} mt-8 max-w-[85vw] sm:max-w-[65vw] md:max-w-[52vw] mx-auto text-center text-[17px] sm:text-[19px] md:text-[21px] leading-[1.8]`}
            style={{ color: `${INK}99` }}
          >
            From British Control to Independence — every act, every arrest, every march that built the road to 1947.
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
          className="absolute top-1/2 left-0 -translate-y-1/2 flex items-center gap-40 sm:gap-56 pl-[10vw] pr-[20vw] will-change-transform"
        >
          {milestones.map((m, idx) => (
            <div
              key={m.year + m.title + idx}
              className="timeline-card flex flex-col shrink-0 w-[260px] sm:w-[300px]"
            >
              {/* backdrop wrapper — same shape + tint for every card */}
              <div
                className="relative w-full aspect-[4/3] mb-6 rounded-[2rem]"
                style={{ backgroundColor: IMAGE_SHAPE.tint }}
              >
                <div
                  className="absolute inset-[10%] overflow-hidden shadow-[0_20px_45px_-20px_rgba(30,23,16,0.35)]"
                  style={{ clipPath: IMAGE_SHAPE.clipPath }}
                >
                  <img
                    src={m.image}
                    alt={m.title}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(180deg, transparent 40%, ${INK}55 100%)`,
                    }}
                  />
                </div>
              </div>

              <span
                className={`${spectralBridgeRegular.className} font-bold text-[7vw] sm:text-[2.4vw] md:text-[1.6vw]`}
                style={{ color: SAFFRON }}
              >
                {m.year}
              </span>
              <h3
                className={`${satoshiRegular.className} font-semibold mt-2 text-[18px] sm:text-[20px] leading-snug`}
                style={{ color: INK }}
              >
                {m.title}
              </h3>
              <p
                className={`${satoshiLight.className} mt-3 text-[15px] sm:text-[16px] leading-[1.6]`}
                style={{ color: `${INK}88` }}
              >
                {m.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CLOSING — emotional note */}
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

        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          custom={0.1}
          variants={fadeUp}
          className={`${satoshiRegular.className} text-[13px] sm:text-[14px] uppercase tracking-[0.35em] font-semibold mb-6`}
          style={{ color: SAFFRON }}
        >
          हर कदम, एक कीमत
        </motion.p>

        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          custom={0.25}
          variants={fadeUp}
          className={`${spectralBridgeRegular.className} font-semibold text-center text-[22px] sm:text-[26px] md:text-[30px] leading-[1.5] max-w-[85vw] sm:max-w-[60vw] md:max-w-[46vw]`}
          style={{ color: INK }}
        >
          Somewhere between a jail cell and a midnight flag, ordinary people decided that freedom was worth everything they had.
        </motion.p>

        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          custom={0.4}
          variants={fadeUp}
          className={`${satoshiLight.className} mt-6 text-center text-[15px] sm:text-[17px] leading-[1.8] max-w-[80vw] sm:max-w-[50vw]`}
          style={{ color: `${INK}88` }}
        >
          We didn't inherit this freedom — we were handed it, by people who never got to see it themselves.
        </motion.p>
      </section>
    </div>
  );
}

export default FreedomJourney;