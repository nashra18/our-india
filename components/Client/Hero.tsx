"use client";
import React, { useEffect, useRef, useState } from "react";
import { Playfair_Display, Hind } from "next/font/google";
import {
  motion,
  MotionStyle,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { PropsWithChildren } from "react";

const freedomSerif = Playfair_Display({ subsets: ["latin"], weight: ["500", "600", "700"] });
const khadiSans = Hind({ subsets: ["latin", "devanagari"], weight: ["400", "500"] });

// --- inlined cn util ---
function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(" ");
}

// --- inlined Marquee (seamless loop, velocity-reactive on scroll) ---
type MarqueeProps = PropsWithChildren & {
  className?: string;
  style?: MotionStyle;
  speed?: number; // percent of one copy's width moved per second
};

function Marquee({ children, speed = 3.5, className, style }: MarqueeProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { mass: 1, damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [-1000, 1000], [-2, 2], { clamp: true });

  useAnimationFrame((t, delta) => {
    const dt = delta / 1000;
    const boost = velocityFactor.get();
    let next = baseX.get() - speed * dt - boost * speed * dt;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div className="overflow-hidden w-full">
      <motion.div
        className={cn("flex whitespace-nowrap w-max", className)}
        style={{ x, ...style }}
      >
        <span className="flex shrink-0">{children}</span>
        <span className="flex shrink-0" aria-hidden="true">
          {children}
        </span>
      </motion.div>
    </div>
  );
}

// --- Mute icon ---
function MuteIcon({ muted }: { muted: boolean }) {
  return muted ? (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M11 5 6 9H3v6h3l5 4z" />
      <line x1="16" y1="9" x2="22" y2="15" />
      <line x1="22" y1="9" x2="16" y2="15" />
    </svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M11 5 6 9H3v6h3l5 4z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18 6a9 9 0 0 1 0 12" />
    </svg>
  );
}

function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  // Decide ONCE which video to render, so only one <video> ever exists/plays —
  // no hidden duplicate decoding/playing in the background on any screen.
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mql.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  // Play when the section enters view, pause when it leaves.
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [isDesktop]);

  const toggleMute = () => setMuted((prev) => !prev);

  // Assumption: repeating marquee phrase — swap for your own copy.
const marqueeText =
  "आज़ादी की पुकार • THE STRUGGLE • स्वराज • THE SACRIFICE • जय हिंद • OUR INDIA • ";
  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden bg-black">
      {/* SINGLE VIDEO — src swaps based on breakpoint, only one ever mounts/plays */}
      {isDesktop !== null && (
        <video
          key={isDesktop ? "desktop" : "mobile"}
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={isDesktop ? "/video/phone2.mp4" : "/phone.mp4.mp4"}
          muted={muted}
          autoPlay
          loop
          playsInline
        />
      )}

      {/* DARK OVERLAY FOR TEXT LEGIBILITY */}
      <div className="absolute inset-0 bg-black/30" />

      {/* MARQUEE — moved down slightly, slower drift */}
      <div className="absolute top-[68%] left-0 w-full -translate-y-1/2 overflow-hidden z-10">
        <Marquee
          speed={1.5}
          className={`${freedomSerif.className} text-[10vw] sm:text-[6vw] md:text-[4.5vw] uppercase tracking-wide text-[#F5EFE0]/90`}
        >
          <span className="pr-8">{marqueeText.repeat(4)}</span>
        </Marquee>
      </div>

      {/* CENTERED DOT */}
      <div className="absolute left-1/2 top-[78%] z-10 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#C9410E]" />

      {/* FULL-WIDTH DIVIDER LINE */}
      <div className="absolute left-0 top-[82%] z-10 w-full h-px bg-[#F5EFE0]/30" />

      {/* TWO-LINE HEADING */}
      <div
        className={`${khadiSans.className} absolute left-1/2 top-[87%] z-10 -translate-x-1/2 text-center text-[#F5EFE0]`}
      >
        <p className="text-[3.4vw] sm:text-[1.6vw] uppercase tracking-[0.3em]">Bharat Ki Kahani</p>
        <p className="text-[3.4vw] sm:text-[1.6vw] uppercase tracking-[0.3em] mt-1">
The Journey That Made Us Free        </p>
      </div>

      {/* MUTE / UNMUTE TOGGLE — bottom */}
      <button
        onClick={toggleMute}
        aria-label={muted ? "Unmute video" : "Mute video"}
        className="absolute bottom-6 right-6 z-20 flex items-center justify-center rounded-full border border-[#F5EFE0]/60 w-11 h-11 text-[#F5EFE0] backdrop-blur-sm bg-black/10 hover:border-[#F5EFE0] transition-colors duration-300"
      >
        <MuteIcon muted={muted} />
      </button>
    </section>
  );
}

export default Hero;