"use client"

import { useEffect, useRef, useState } from "react"

// ⚠️ Adjust this path to wherever your font.ts actually lives, e.g.
// "@/font/font" or "../../font/font"
import {
  satoshiRegular,
  satoshiMedium,
  rigata,
  spectralBridgeRegular,
} from "@/font/font"

// ---------------------------------------------------------------------
// PALETTE — "whitest gray" paper tone, near-black ink, and two accents
// pulled from the tricolour without leaning on the tired terracotta/
// cream AI-default combo. Rust for urgency, deep indigo for authority.
// ---------------------------------------------------------------------
const BG = "#F7F6F2" // whitest gray — warm paper, not stark white
const CARD = "#FFFFFF"
const INK = "#17140F" // near-black charcoal, not pure black
const MUTED = "#8C8577"
const LINE = "rgba(23,20,15,0.10)"
const ACCENT = "#C1440C" // rust / vermillion
const ACCENT2 = "#15305C" // deep indigo, Ashoka-chakra adjacent

// ---------------------------------------------------------------------
// DATA — every figure below is a real, sourced national statistic.
// Swap the `source` line if you update a number; keep it, because the
// citation IS the point of this page.
// ---------------------------------------------------------------------
const PROBLEMS = [
  {
    file: "01",
    stat: "14.1%",
    title: "School Dropouts",
    desc: "India's secondary-school dropout rate in 2023–24. At this stage, 14.1% of students were recorded as leaving school before completing the level.",
    source: "UDISE+ Report 2023–24 — Ministry of Education",
  },
  {
    file: "02",
    stat: "35.5%",
    title: "Child Stunting",
    desc: "More than one in three children under five were stunted according to India's latest completed National Family Health Survey — a sign of chronic undernutrition.",
    source: "NFHS-5, 2019–21 — Ministry of Health & Family Welfare",
  },
  {
    file: "03",
    stat: "11.28%",
    title: "Multidimensional Poverty",
    desc: "NITI Aayog estimates that 11.28% of India's population remained multidimensionally poor in 2022–23, although this figure is described as a likely estimate.",
    source: "NITI Aayog — National Multidimensional Poverty Index",
  },
  {
    file: "04",
    stat: "4.45L",
    title: "Crimes Against Women",
    desc: "4,45,256 cases of crimes against women were registered across India in 2022 — covering offences recorded under multiple categories.",
    source: "Crime in India 2022 — NCRB",
  },
  {
    file: "05",
    stat: "48.9",
    title: "Air Pollution",
    desc: "India's average annual PM2.5 concentration in 2025 was 48.9 µg/m³ — almost 9.8 times the WHO annual guideline of 5 µg/m³.",
    source: "2025 World Air Quality Report — IQAir",
  },
  {
    file: "06",
    stat: "39/100",
    title: "Corruption",
    desc: "India scored 39 out of 100 in the 2025 Corruption Perceptions Index and ranked 91st among 182 countries for perceived public-sector corruption.",
    source: "Corruption Perceptions Index 2025 — Transparency International",
  },
  {
    file: "07",
    stat: "32.1%",
    title: "Child Underweight",
    desc: "Nearly one in three children under five were underweight in NFHS-5. The same survey recorded 19.3% as wasted and 35.5% as stunted.",
    source: "NFHS-5, 2019–21 — Ministry of Health & Family Welfare",
  },
  {
    file: "08",
    stat: "41.8%",
    title: "Youth Outside Work",
    desc: "Among Indians aged 15–29, only 41.8% were in the labour force in October–December 2025 under the current weekly status measure.",
    source: "PLFS Quarterly Bulletin, Oct–Dec 2025 — MoSPI",
  },
];

const QUESTIONS = [
  { text: "Until when?", side: "left" },
  { text: "Whose responsibility is this?", side: "right" },
  { text: "Why does this keep happening?", side: "left" },
  { text: "Who will answer for it?", side: "right" },
  { text: "How much longer do we wait?", side: "left" },
  { text: "Who was freedom actually fought for?", side: "right" },
  { text: "When does it really change?", side: "left" },
  { text: "Whose fault is it, in the end?", side: "right" },
]

export default function Problems() {
  return (
    <main style={{ backgroundColor: BG, color: INK }} className="w-full overflow-x-hidden">
      {/* SCREEN 1 — TWO INDIAS */}
      <section className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-24 gap-10">
        <p
          className={satoshiMedium.className + " reveal-up look-again-eyebrow"}
        >
          <span className="look-again-tick text-5xl" />
          Look Again
        </p>
<div className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 justify-items-center gap-4 md:gap-6">
  <img
    src="/india/goodindia.png"
    alt="India"
    className="reveal-img w-48 h-64 md:w-56 md:h-80 lg:w-64 lg:h-96 object-cover grayscale contrast-125"
  />

  <img
    src="/india/badindia.png"
    alt="India"
    className="reveal-img reveal-img-delay w-48 h-64 md:w-56 md:h-80 lg:w-64 lg:h-96 object-cover grayscale contrast-125"
  />
</div>
        <h1
          className={rigata.className + " reveal-up reveal-up-delay-1 text-center leading-[0.95] text-[12vw] md:text-[6.5rem] max-w-6xl"}
        >
          BOTH ARE <span style={{ color: ACCENT }}>INDIA</span>.
          <br />
          BOTH NEED TO BE SEEN.
        </h1>

        <p
          className={satoshiRegular.className + " reveal-up reveal-up-delay-2 max-w-2xl text-center text-base md:text-lg leading-relaxed"}
          style={{ color: MUTED }}
        >
          Not one truer than the other, not one to look away from and the
          other to be proud of. The same soil holds both. The same flag flies
          over both. If we only choose to see the India that makes us
          comfortable, we will never see the one that needs us most.
        </p>
      </section>

      {/* SCREEN 2 — THE UNRESOLVED FILE (8 problems, dossier cards) */}
      <section className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-24">
        <p className={satoshiMedium.className + " uppercase tracking-[0.3em] text-xs mb-4"} style={{ color: ACCENT }}>
          The Unresolved File
        </p>
        <h2 className={spectralBridgeRegular.className + " text-3xl md:text-5xl mb-4 text-center max-w-3xl"}>
          Who has the answers to these questions?
        </h2>
        <p className={satoshiRegular.className + " text-sm md:text-base mb-16 text-center max-w-xl"} style={{ color: MUTED }}>
          Eight open cases. Every figure below is real, sourced, and current
          — not a talking point.
        </p>

        <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROBLEMS.map((problem, i) => (
            <ProblemCard key={problem.title} index={i} {...problem} />
          ))}
        </div>
      </section>

      {/* SCREEN 2.5 — DAILY, IN NUMBERS */}
      <section className="reveal-up min-h-[60vh] w-full flex flex-col items-center justify-center px-6 py-20 border-y" style={{ borderColor: LINE }}>
        <p className={satoshiMedium.className + " uppercase tracking-[0.3em] text-sm mb-10"} style={{ color: MUTED }}>
          Every single day, in this country
        </p>
        <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-10 text-center">
          <Counter target={86} suffix="" label="rape cases reported" font={rigata.className} muted={MUTED} accent={ACCENT} />
          <Counter target={80} suffix="" label="murders recorded" font={rigata.className} muted={MUTED} accent={ACCENT} />
          <Counter target={109} suffix="" label="children abused" font={rigata.className} muted={MUTED} accent={ACCENT} />
        </div>
        <p className={satoshiRegular.className + " text-xs md:text-sm mt-10 text-center max-w-xl"} style={{ color: MUTED }}>
          Figures are national daily averages drawn from published NCRB crime
          data. Real people, not just numbers.
        </p>
      </section>

      {/* SCREEN 3 — QUESTION WALL */}
      <section className="relative min-h-[160vh] w-full flex flex-col items-center py-32 px-6">
        {QUESTIONS.map((q, i) => (
          <QuestionLine key={i} text={q.text} side={q.side} />
        ))}
      </section>

      {/* SCREEN 4 — THE HUGE QUESTION */}
      <section className="min-h-screen w-full flex items-center justify-center px-6">
        <BigQuestion />
      </section>

      {/* SCREEN 5 — FREEDOM FIGHTERS */}
      <section className="reveal-up min-h-screen w-full flex flex-col items-center justify-center px-6 py-24 gap-8 text-center">
        <p className={satoshiMedium.className + " uppercase tracking-[0.3em] text-sm"} style={{ color: MUTED }}>
          Remember
        </p>
        <h2 className={rigata.className + " text-[9vw] md:text-6xl leading-tight max-w-4xl"}>
          Our freedom fighters, our people, <span style={{ color: ACCENT }}>did not fight for this</span>.
        </h2>
        <p className={satoshiRegular.className + " max-w-2xl text-base md:text-lg"} style={{ color: MUTED }}>
          They imagined an India where every question had an answer, and
          every citizen stood equal. That dream is still unfinished — and
          finishing it is on us.
        </p>
      </section>

      <style jsx global>{`
        @keyframes revealUp {
          from { opacity: 0; transform: translateY(32px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes revealImg {
          from { opacity: 0; transform: scale(1.06); filter: blur(6px); }
          to { opacity: 1; transform: scale(1); filter: blur(0); }
        }
        @keyframes floatCard {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes pulseGlow {
          0%, 100% { text-shadow: 0 0 0 rgba(193,68,12,0); }
          50% { text-shadow: 0 0 22px rgba(193,68,12,0.30); }
        }

        .reveal-up {
          opacity: 0;
          animation: revealUp 0.9s cubic-bezier(0.22,1,0.36,1) forwards;
        }
        .reveal-up-delay-1 { animation-delay: 0.15s; }
        .reveal-up-delay-2 { animation-delay: 0.3s; }

        .reveal-img {
          opacity: 0;
          animation: revealImg 1.1s cubic-bezier(0.22,1,0.36,1) forwards;
        }
        .reveal-img-delay { animation-delay: 0.15s; }

        /* --- Look Again eyebrow: bold, weighted, with a tick mark --- */
        .look-again-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.32em;
          font-size: 0.95rem;
          color: ${INK};
        }
        .look-again-tick {
          width: 22px;
          height: 3px;
          background: ${ACCENT};
          display: inline-block;
        }

        /* --- Dossier-style problem card --- */
        .problem-card {
          position: relative;
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.6s cubic-bezier(0.22,1,0.36,1), transform 0.6s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease, border-color 0.35s ease;
          border-radius: 4px;
          background: ${CARD};
          border: 1px solid ${LINE};
          padding: 22px 20px 18px;
          display: flex;
          flex-direction: column;
          min-height: 100%;
        }
        .problem-card.in-view {
          opacity: 1;
          transform: translateY(0);
        }
        .problem-card:hover {
          animation: floatCard 2.4s ease-in-out infinite;
          border-color: rgba(193,68,12,0.4);
          box-shadow: 0 14px 32px rgba(23,20,15,0.08);
        }
        .problem-card .card-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
        }
        .problem-card .card-file {
          font-family: monospace;
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          color: ${MUTED};
        }
        .problem-card .card-status {
          font-family: monospace;
          font-size: 0.6rem;
          letter-spacing: 0.1em;
          color: ${ACCENT};
          border: 1px solid rgba(193,68,12,0.35);
          padding: 2px 6px;
          border-radius: 2px;
        }
        .problem-card .card-stat {
          font-size: 2.4rem;
          line-height: 1;
          color: ${ACCENT2};
        }
        .problem-card .card-title {
          font-size: 1.05rem;
          margin-top: 10px;
          font-weight: 600;
          color: ${INK};
        }
        .problem-card .card-desc {
          font-size: 0.82rem;
          line-height: 1.55;
          margin-top: 8px;
          color: ${MUTED};
          flex-grow: 1;
        }
        .problem-card .card-source {
          font-family: monospace;
          font-size: 0.65rem;
          letter-spacing: 0.04em;
          color: ${MUTED};
          margin-top: 16px;
          padding-top: 12px;
          border-top: 1px solid ${LINE};
        }

        .question-line {
          opacity: 0;
          transition: opacity 0.8s cubic-bezier(0.22,1,0.36,1), transform 0.8s cubic-bezier(0.22,1,0.36,1);
        }
        .question-left { transform: translateX(-90px); }
        .question-right { transform: translateX(90px); }
        .question-line.in-view {
          opacity: 1;
          transform: translateX(0);
          animation: pulseGlow 3s ease-in-out infinite;
        }

        .big-question {
          opacity: 0;
          transform: scale(0.9);
          filter: blur(4px);
          transition: opacity 1s cubic-bezier(0.22,1,0.36,1), transform 1s cubic-bezier(0.22,1,0.36,1), filter 1s cubic-bezier(0.22,1,0.36,1);
        }
        .big-question.in-view {
          opacity: 1;
          transform: scale(1);
          filter: blur(0);
        }

        @media (prefers-reduced-motion: reduce) {
          .reveal-up, .reveal-img, .problem-card, .question-line, .big-question {
            animation: none !important;
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
            filter: none !important;
          }
        }
      `}</style>
    </main>
  )
}

function useInView(threshold) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.classList.add("in-view")
          observer.disconnect()
        }
      },
      { threshold: threshold || 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

function ProblemCard(props) {
  const ref = useInView()

  return (
    <div ref={ref} className="problem-card" style={{ transitionDelay: props.index * 90 + "ms" }}>
      <div className="card-top-row">
        <span className="card-file">FILE {props.file}/08</span>
        <span className="card-status">UNRESOLVED</span>
      </div>
      <span className={rigata.className + " card-stat"}>{props.stat}</span>
      <div className={spectralBridgeRegular.className + " card-title"}>{props.title}</div>
      <p className={satoshiRegular.className + " card-desc"}>{props.desc}</p>
      <div className="card-source">SOURCE — {props.source}</div>
    </div>
  )
}

function QuestionLine(props) {
  const ref = useInView()
  const isLeft = props.side === "left"

  return (
    <div
      ref={ref}
      className={"question-line " + (isLeft ? "question-left" : "question-right") + " w-full max-w-3xl py-6"}
      style={{ textAlign: isLeft ? "left" : "right" }}
    >
      <div className={spectralBridgeRegular.className + " text-2xl md:text-4xl"}>{props.text}</div>
    </div>
  )
}

function BigQuestion() {
  const ref = useInView(0.4)

  return (
    <div ref={ref} className="big-question text-center max-w-4xl">
      <p className={rigata.className + " text-[10vw] md:text-7xl leading-[1.05]"}>
        How many <span style={{ color: ACCENT }}>questions</span> has this country left unanswered?
      </p>
    </div>
  )
}

function Counter(props) {
  const ref = useInView(0.5)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return
        const duration = 1200
        const start = performance.now()
        function tick(now) {
          const progress = Math.min((now - start) / duration, 1)
          setValue(Math.floor(progress * props.target))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
        observer.disconnect()
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [props.target])

  return (
    <div ref={ref}>
      <div className={props.font + " text-5xl md:text-6xl"} style={{ color: props.accent }}>
        {value}
        {props.suffix}
      </div>
      <div className="text-sm mt-2" style={{ color: props.muted }}>
        {props.label}
      </div>
    </div>
  )
}