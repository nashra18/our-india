"use client";
import React, { useState, useMemo, useCallback } from "react";
import quotes from "../../data/quote.json";



interface WisdomItem {
  id: string;
  category: string;
  emotion: string[];
  person: string;
  quote: string;
  lesson: string;
}

const WISDOM_DATA: WisdomItem[] = quotes;

const EMOTION_GROUPS = {
  "Hope & Dreams": ["hope","hopeless","ambition","wonder","contentment","love"],
  "Sadness & Loss": ["sad","lost","lonely","defeated","failure","struggling","difficult","hurt"],
  "Fear & Courage": ["fear","afraid","courage","anxious","weak","hesitant"],
  "Anger & Peace": ["anger","angry","peace","resentment","forgiveness"],
  "Confusion & Reflection": ["confused","uncertain","overwhelmed","distracted","unfocused","mind","mindfulness","reflection"],
  "Motivation & Growth": ["motivation","unmotivated","hardwork","discipline","effort","tired","thinking","time","strategy","curious","learning"],
  "Purpose & Kindness": ["purpose","kindness","compassion","humanity","values","family","simplicity","patience","proud"],
  "Freedom & Identity": ["freedom","trapped","belonging","identity","self-doubt","division","justice","unfair","responsibility","growing","change","stuck","powerless","agriculture"],
};

const GROUP_NAMES = Object.keys(EMOTION_GROUPS);

// Each group gets a border/badge/active color set — used on the cards, not just the chips
const CHIP_PALETTE = [
  { bg: "bg-rose-50", text: "text-rose-700", ring: "ring-rose-200", active: "bg-rose-600", accent: "border-l-rose-400" },
  { bg: "bg-orange-50", text: "text-orange-700", ring: "ring-orange-200", active: "bg-orange-600", accent: "border-l-orange-400" },
  { bg: "bg-lime-50", text: "text-lime-700", ring: "ring-lime-200", active: "bg-lime-600", accent: "border-l-lime-400" },
  { bg: "bg-emerald-50", text: "text-emerald-700", ring: "ring-emerald-200", active: "bg-emerald-600", accent: "border-l-emerald-400" },
  { bg: "bg-cyan-50", text: "text-cyan-700", ring: "ring-cyan-200", active: "bg-cyan-600", accent: "border-l-cyan-400" },
  { bg: "bg-indigo-50", text: "text-indigo-700", ring: "ring-indigo-200", active: "bg-indigo-600", accent: "border-l-indigo-400" },
  { bg: "bg-fuchsia-50", text: "text-fuchsia-700", ring: "ring-fuchsia-200", active: "bg-fuchsia-600", accent: "border-l-fuchsia-400" },
  { bg: "bg-pink-50", text: "text-pink-700", ring: "ring-pink-200", active: "bg-pink-600", accent: "border-l-pink-400" },
];

const AVATAR_PALETTE = [
  "bg-rose-100 text-rose-800", "bg-orange-100 text-orange-800", "bg-amber-100 text-amber-800",
  "bg-lime-100 text-lime-800", "bg-emerald-100 text-emerald-800", "bg-teal-100 text-teal-800",
  "bg-cyan-100 text-cyan-800", "bg-sky-100 text-sky-800", "bg-indigo-100 text-indigo-800",
  "bg-violet-100 text-violet-800", "bg-fuchsia-100 text-fuchsia-800", "bg-pink-100 text-pink-800",
];

function hashString(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

function initials(name: string) {
  return name
    .split(" ")
    .filter((w) => w.length && /[A-Za-z]/.test(w[0]))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

// Fisher–Yates — new random order every time it's called
function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Which group a wisdom entry's raw emotions fall into, for the card's accent color
const groupIndexByRawEmotion = (() => {
  const map: Record<string, number> = {};
  GROUP_NAMES.forEach((group, idx) => {
    EMOTION_GROUPS[group as keyof typeof EMOTION_GROUPS].forEach((raw) => {
      map[raw] = idx;
    });
  });
  return map;
})();

function accentIndexFor(item: (typeof WISDOM_DATA)[number]) {
  for (const e of item.emotion) {
    if (e in groupIndexByRawEmotion) return groupIndexByRawEmotion[e];
  }
  return 0;
}

export default function Lessons() {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  // Bumping this reshuffles the deck — starts already shuffled on first load
  const [shuffleSeed, setShuffleSeed] = useState(() => Math.random());

  const shuffled = useMemo(() => shuffleArray(WISDOM_DATA), [shuffleSeed]);

  const reshuffle = useCallback(() => setShuffleSeed(Math.random()), []);

  const groupCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    GROUP_NAMES.forEach((group) => {
      const rawSet = new Set(EMOTION_GROUPS[group as keyof typeof EMOTION_GROUPS]);
      counts[group] = WISDOM_DATA.filter((item) => item.emotion.some((e) => rawSet.has(e))).length;
    });
    return counts;
  }, []);

  const filtered = useMemo(() => {
    let items = shuffled;
    if (activeGroup) {
      const rawSet = new Set(EMOTION_GROUPS[activeGroup as keyof typeof EMOTION_GROUPS]);
      items = items.filter((item) => item.emotion.some((e) => rawSet.has(e)));
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      items = items.filter(
        (item) =>
          item.person.toLowerCase().includes(q) ||
          item.quote.toLowerCase().includes(q) ||
          item.lesson.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      );
    }
    return items;
  }, [shuffled, activeGroup, query]);

  return (
    <div className="min-h-screen w-full bg-amber-50 text-stone-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {/* HERO */}
        <header className="mb-10 text-center max-w-2xl mx-auto">
          <span className="inline-block text-[11px] font-semibold tracking-[0.25em] uppercase text-amber-700 bg-amber-100 rounded-full px-3 py-1 mb-4">
            200 voices, one thread
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-stone-900 leading-[1.1]">
            Wisdom, by how you feel
          </h1>
          <p className="mt-4 text-stone-500 text-sm sm:text-base leading-relaxed">
            Two hundred lines from the people who built, questioned and dreamed
            this country into being — from freedom fighters to scientists to
            writers. No search bar of centuries, just a feeling. Tell us where
            you are, and we'll hand you words from someone who stood there too.
          </p>
        </header>

        {/* SEARCH + SHUFFLE */}
        <div className="mb-4 flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, category or a word..."
            className="flex-1 rounded-full border border-amber-200 bg-white px-5 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-400 placeholder:text-stone-400"
          />
          <button
            onClick={reshuffle}
            className="shrink-0 flex items-center justify-center gap-2 rounded-full border border-amber-200 bg-white px-5 py-2.5 text-sm font-medium text-stone-600 shadow-sm hover:bg-amber-100 hover:text-amber-800 transition-colors"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 3 21 3 21 8" />
              <line x1="4" y1="20" x2="21" y2="3" />
              <polyline points="21 16 21 21 16 21" />
              <line x1="15" y1="15" x2="21" y2="21" />
              <line x1="4" y1="4" x2="9" y2="9" />
            </svg>
            Shuffle
          </button>
        </div>

        {/* FILTER CHIPS */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setActiveGroup(null)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium ring-1 transition-all ${
              activeGroup === null
                ? "bg-stone-800 text-white ring-stone-800"
                : "bg-white text-stone-600 ring-stone-200 hover:ring-stone-300"
            }`}
          >
            All ({WISDOM_DATA.length})
          </button>
          {GROUP_NAMES.map((group, idx) => {
            const palette = CHIP_PALETTE[idx % CHIP_PALETTE.length];
            const isActive = activeGroup === group;
            return (
              <button
                key={group}
                onClick={() => setActiveGroup(isActive ? null : group)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium ring-1 transition-all ${
                  isActive
                    ? `${palette.active} text-white ring-transparent shadow-sm`
                    : `${palette.bg} ${palette.text} ${palette.ring} hover:shadow-sm`
                }`}
              >
                {group} ({groupCounts[group]})
              </button>
            );
          })}
        </div>

        <div className="mb-4 text-sm text-stone-500">
          {filtered.length} {filtered.length === 1 ? "quote" : "quotes"}
          {activeGroup ? (
            <>
              {" "}for <span className="font-semibold text-stone-700">{activeGroup}</span>
            </>
          ) : null}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-stone-400">
            No quotes match yet — try a different feeling or search term.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item) => {
              const avatarClass = AVATAR_PALETTE[hashString(item.person) % AVATAR_PALETTE.length];
              const accent = CHIP_PALETTE[accentIndexFor(item) % CHIP_PALETTE.length];
              return (
                <div
                  key={item.id}
                  className={`relative bg-white rounded-2xl shadow-sm border border-amber-100 border-l-4 ${accent.accent} p-5 flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-200`}
                >
                  <svg
                    className="absolute top-4 right-4 text-amber-100"
                    width="34" height="34" viewBox="0 0 24 24" fill="currentColor"
                  >
                    <path d="M9.5 4C6 4 3 7 3 11.5c0 3.5 2 6 5 6.5l1-2c-2-.5-3-2-3-4h3.5V4H9.5zm9 0C15 4 12 7 12 11.5c0 3.5 2 6 5 6.5l1-2c-2-.5-3-2-3-4h3.5V4H18.5z" />
                  </svg>

                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center font-semibold text-sm shrink-0 ${avatarClass}`}>
                      {initials(item.person)}
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-stone-800 truncate">{item.person}</div>
                      <span className={`inline-block mt-0.5 text-[10px] font-medium uppercase tracking-wide px-2 py-0.5 rounded-full ${accent.bg} ${accent.text}`}>
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <p className="relative z-10 text-stone-700 text-sm leading-relaxed italic mb-3 flex-1">
                    "{item.quote}"
                  </p>

                  <div className="border-t border-amber-100 pt-3">
                    <p className="text-xs text-stone-500 leading-relaxed">{item.lesson}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}