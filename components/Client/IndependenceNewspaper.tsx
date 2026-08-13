"use client";

import React from "react";

interface FreedomFighter {
  name: string;
  years: string;
  role: string;
  struggle: string;
  image: string;
}

/* ============================================================
   DATA — FREEDOM FIGHTERS
============================================================ */

const freedomFighters: FreedomFighter[] = [
  {
    name: "Mahatma Gandhi",
    years: "1869 — 1948",
    role: "Leader · Non-Violence",
    struggle:
      "He turned resistance into a movement of ordinary people, using non-cooperation, civil disobedience and peaceful protest against colonial rule.",
    image: "/heroes/mahatma-gandhi.png",
  },
  {
    name: "Bhagat Singh",
    years: "1907 — 1931",
    role: "Revolutionary",
    struggle:
      "A young revolutionary who gave his life to the cause of independence and became a lasting symbol of courage, sacrifice and resistance.",
    image: "/heroes/bhagat-singh.png",
  },
  {
    name: "Subhas Chandra Bose",
    years: "1897 — 1945",
    role: "Leader · INA",
    struggle:
      "He believed freedom demanded determined action and organised the Indian National Army to fight colonial rule.",
    image: "/heroes/subhas-chandra-bose.png",
  },
  {
    name: "Rani Lakshmibai",
    years: "1828 — 1858",
    role: "Queen of Jhansi",
    struggle:
      "She refused to surrender Jhansi and became one of the strongest symbols of resistance during the uprising of 1857.",
    image: "/heroes/rani-lakshmibai.png",
  },
  {
    name: "Sardar Vallabhbhai Patel",
    years: "1875 — 1950",
    role: "Nationalist Leader",
    struggle:
      "He played a major role in India's freedom movement and later helped bring hundreds of princely states into the independent Indian Union.",
    image: "/heroes/sardar-vallabhbhai-patel.png",
  },
  {
    name: "Jawaharlal Nehru",
    years: "1889 — 1964",
    role: "Nationalist Leader",
    struggle:
      "He spent years in prison for his participation in the freedom movement and later became independent India's first Prime Minister.",
    image: "/heroes/jawaharlal-nehru.png",
  },
  {
    name: "Chandrashekhar Azad",
    years: "1906 — 1931",
    role: "Revolutionary",
    struggle:
      "He devoted himself to revolutionary resistance and became one of the most recognised young faces of India's struggle against British rule.",
    image: "/heroes/chandrashekhar-azad.png",
  },
  {
    name: "Sarojini Naidu",
    years: "1879 — 1949",
    role: "Poet · Nationalist",
    struggle:
      "She used both her voice and political leadership to mobilise people and encourage women to become part of the national movement.",
    image: "/heroes/sarojini-naidu.png",
  },
  {
    name: "Bal Gangadhar Tilak",
    years: "1856 — 1920",
    role: "Nationalist Leader",
    struggle:
      "He turned the demand for self-rule into a powerful political force and helped spread nationalist ideas among ordinary Indians.",
    image: "/heroes/bal-gangadhar-tilak.png",
  },
  {
    name: "Matangini Hazra",
    years: "1870 — 1942",
    role: "Quit India Movement",
    struggle:
      "An elderly participant in the Quit India Movement whose courage became a symbol of how ordinary people stood against colonial repression.",
    image: "/heroes/matangini-hazra.png",
  },
  {
    name: "Mangal Pandey",
    years: "1827 — 1857",
    role: "1857 Uprising",
    struggle:
      "Remembered as one of the early figures associated with the uprising of 1857 against British military and political control.",
    image: "/heroes/mangal-pandey.png",
  },
  {
    name: "Dadabhai Naoroji",
    years: "1825 — 1917",
    role: "Political Thinker",
    struggle:
      "He used economic evidence to expose the exploitation of India under colonial rule and gave the national movement an important intellectual foundation.",
    image: "/heroes/dadabhai-naoroji.png",
  },
  {
    name: "Gopal Krishna Gokhale",
    years: "1866 — 1915",
    role: "Political Leader",
    struggle:
      "He believed political freedom required education, reform and public participation, influencing a younger generation of nationalists.",
    image: "/heroes/gopal-krishna-gokhale.png",
  },
  {
    name: "Lala Lajpat Rai",
    years: "1865 — 1928",
    role: "Nationalist Leader",
    struggle:
      "He became one of the strongest nationalist voices of his generation and demanded greater political action against colonial rule.",
    image: "/heroes/lala-lajpat-rai.png",
  },
  {
    name: "Bipin Chandra Pal",
    years: "1858 — 1932",
    role: "Nationalist Leader",
    struggle:
      "He strongly supported Swadeshi, national education and political resistance during a more assertive phase of India's freedom movement.",
    image: "/heroes/bipin-chandra-pal.png",
  },
  {
    name: "Maulana Abul Kalam Azad",
    years: "1888 — 1958",
    role: "Scholar · Nationalist",
    struggle:
      "A scholar, journalist and political leader who opposed colonial rule and strongly advocated unity during India's freedom struggle.",
    image: "/heroes/maulana-abul-kalam-azad.png",
  },
  {
    name: "Annie Besant",
    years: "1847 — 1933",
    role: "Home Rule Movement",
    struggle:
      "She became a powerful advocate of Home Rule and used writing, speeches and political organisation to demand self-government.",
    image: "/heroes/annie-besant.png",
  },
  {
    name: "Khan Abdul Ghaffar Khan",
    years: "1890 — 1988",
    role: "Frontier Gandhi",
    struggle:
      "He organised a powerful non-violent movement among the Pashtun people and demonstrated the strength of disciplined peaceful resistance.",
    image: "/heroes/khan-abdul-ghaffar-khan.png",
  },
  {
    name: "Aruna Asaf Ali",
    years: "1909 — 1996",
    role: "Quit India Movement",
    struggle:
      "She became one of the recognisable faces of resistance during the Quit India Movement and continued political activity despite repression.",
    image: "/heroes/aruna-asaf-ali.png",
  },
  {
    name: "Usha Mehta",
    years: "1920 — 2000",
    role: "Underground Radio",
    struggle:
      "She helped operate the secret Congress Radio, carrying news and messages when colonial censorship attempted to silence the movement.",
    image: "/heroes/usha-mehta.png",
  },
  {
    name: "Ram Prasad Bismil",
    years: "1897 — 1927",
    role: "Revolutionary",
    struggle:
      "Poet and revolutionary who believed independence demanded direct resistance and was prepared to sacrifice his life for that belief.",
    image: "/heroes/ram-prasad-bismil.png",
  },
  {
    name: "Ashfaqulla Khan",
    years: "1900 — 1927",
    role: "Revolutionary",
    struggle:
      "He worked alongside revolutionary comrades and became a powerful symbol of friendship and unity across religious communities.",
    image: "/heroes/ashfaqulla-khan.png",
  },
  {
    name: "Surya Sen",
    years: "1894 — 1934",
    role: "Revolutionary",
    struggle:
      "Known as Masterda, he organised revolutionary resistance in Chittagong and became an important figure in the armed struggle.",
    image: "/heroes/surya-sen.png",
  },
  {
    name: "Alluri Sitarama Raju",
    years: "1897 — 1924",
    role: "Tribal Resistance",
    struggle:
      "He led tribal communities against colonial policies in the forest regions of present-day Andhra Pradesh.",
    image: "/heroes/alluri-sitarama-raju.png",
  },
  {
    name: "Birsa Munda",
    years: "1875 — 1900",
    role: "Tribal Leader",
    struggle:
      "He led a powerful movement among tribal communities against colonial authority and exploitation.",
    image: "/heroes/birsa-munda.png",
  },
  {
    name: "Begum Hazrat Mahal",
    years: "1820 — 1879",
    role: "1857 Resistance",
    struggle:
      "She became a major leader of resistance in Awadh during the uprising of 1857 and refused to accept British control.",
    image: "/heroes/begum-hazrat-mahal.png",
  },
  {
    name: "Tantia Tope",
    years: "1814 — 1859",
    role: "Military Leader",
    struggle:
      "One of the important military leaders of 1857 who continued resistance across central India even after the uprising weakened.",
    image: "/heroes/tantia-tope.png",
  },
  {
    name: "Rajendra Prasad",
    years: "1884 — 1963",
    role: "Nationalist Leader",
    struggle:
      "He participated in the national movement, endured imprisonment and later became independent India's first President.",
    image: "/heroes/rajendra-prasad.png",
  },
  {
    name: "C. Rajagopalachari",
    years: "1878 — 1972",
    role: "Freedom Movement Leader",
    struggle:
      "He participated actively in nationalist politics and helped carry the movement through the difficult transition toward independence.",
    image: "/heroes/c-rajagopalachari.png",
  },
  {
    name: "Kasturba Gandhi",
    years: "1869 — 1944",
    role: "Freedom Movement Activist",
    struggle:
      "She participated in the national movement, endured imprisonment and became an important figure in the everyday struggle for independence.",
    image: "/heroes/kasturba-gandhi.png",
  },
];

/* ============================================================
   MORE NAMES — NOT IN THE CARDS ABOVE
============================================================ */

const moreFreedomFighters: string[] = [
  "Khudiram Bose",
  "Kanaklata Barua",
  "Preetilata Waddedar",
  "Velu Nachiyar",
  "Rani Gaidinliu",
  "Tirot Sing",
  "Peer Ali Khan",
  "Vasudev Balwant Phadke",
  "Veer Kunwar Singh",
  "Bakht Khan",
  "Moulvi Ahmadullah Shah",
  "Nana Saheb",
  "Kittur Chennamma",
  "Pazhassi Raja",
  "Sohan Singh Bhakna",
  "Kartar Singh Sarabha",
  "Madan Lal Dhingra",
  "V. O. Chidambaram Pillai",
  "Barindra Kumar Ghosh",
  "Rash Behari Bose",
  "Batukeshwar Dutt",
  "Bagha Jatin",
  "Prafulla Chaki",
  "Jatin Das",
  "Shivaram Rajguru",
  "Sukhdev Thapar",
  "Yogendra Shukla",
  "Ganesh Ghosh",
  "Kalpana Dutt",
  "Bina Das",
  "Suniti Choudhury",
  "Santi Ghosh",
  "Durga Bhabhi",
  "Madam Bhikaji Cama",
  "Lala Har Dayal",
  "Chittaranjan Das",
  "Motilal Nehru",
  "Vithalbhai Patel",
  "Purushottam Das Tandon",
  "Govind Ballabh Pant",
  "Jayaprakash Narayan",
  "Ram Manohar Lohia",
  "Acharya Narendra Dev",
  "Sucheta Kripalani",
  "J. B. Kripalani",
  "Vijaya Lakshmi Pandit",
  "Kamaladevi Chattopadhyay",
  "Muthulakshmi Reddy",
  "Kamala Nehru",
  "Rajkumari Amrit Kaur",
  "Captain Lakshmi Sahgal",
  "Abid Hasan Safrani",
  "Shah Nawaz Khan",
  "Gurbaksh Singh Dhillon",
  "Prem Kumar Sahgal",
  "Mohan Singh",
  "Ganesh Shankar Vidyarthi",
  "Vinayak Damodar Savarkar",
  "Ganesh Damodar Savarkar",
  "Shyamji Krishna Varma",
  "Sohan Singh Josh",
  "Udham Singh",
  "Bhagwati Charan Vohra",
  "Yashpal",
  "Shiv Verma",
  "Manmath Nath Gupta",
  "Jogesh Chandra Chatterjee",
  "Komaram Bheem",
  "Rani Abbakka",
  "Onake Obavva",
  "Velu Thampi Dalawa",
  "Buxi Jagabandhu",
  "Sangolli Rayanna",
  "Bhima Bhoi",
  "Laxman Naik",
  "Jhalkari Bai",
  "Uda Devi",
  "Azizan Bai",
  "Raja Mahendra Pratap",
  "Sri Aurobindo",
  "Lal Bahadur Shastri",
  "Baba Ramchandra",
  "Swami Sahajanand Saraswati",
  "Indulal Yagnik",
  "K. Kamaraj",
  "C. Sankaran Nair",
  "Potti Sreeramulu",
  "T. Prakasam",
  "Kanailal Dutta",
  "Basanti Devi",
  "Nellie Sengupta",
  "Tara Rani Srivastava",
  "Rani Avantibai Lodhi",
  "Hemu Kalani",
  "Baji Rout",
  "Sardar Ajit Singh",
  "Bhai Parmanand",
  "Taraknath Das",
  "Har Kishan",
  "Rajendra Lahiri",
];

/* ============================================================
   FONTS
============================================================ */

const fonts = `
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Playfair+Display:ital,wght@0,500;0,600;0,700;0,800;0,900;1,500;1,700&family=Special+Elite&display=swap');

.ff-card {
  transition:
    transform .3s ease,
    box-shadow .3s ease;
}

.ff-card:hover {
  transform: translateY(-5px);
  box-shadow: 6px 7px 0 #1E1710;
}

.ff-card img {
  transition:
    transform .6s cubic-bezier(.2,.8,.2,1),
    filter .4s ease;
}

.ff-card:hover img {
  transform: scale(1.04);
  filter: grayscale(100%) contrast(1.15);
}

`;

/* ============================================================
   GRAIN
============================================================ */

function Grain() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-20"
      style={{
        backgroundImage:
          "radial-gradient(rgba(30,23,16,.5) .55px, transparent .55px)",
        backgroundSize: "3px 3px",
        opacity: 0.05,
        mixBlendMode: "multiply",
      }}
    />
  );
}

/* ============================================================
   RULE
============================================================ */

function Rule({ thick = false }: { thick?: boolean }) {
  return (
    <div
      className="w-full"
      style={{
        borderTop: `${thick ? 3 : 1}px solid #1E1710`,
        opacity: thick ? 0.9 : 0.5,
      }}
    />
  );
}

/* ============================================================
   IMAGE — FIGHTER CARD
============================================================ */

function FighterImage({ fighter }: { fighter: FreedomFighter }) {
  const [error, setError] = React.useState(false);

  if (error) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#2A241D]">
        <span
          className="text-5xl text-[#F5EFE0]/20"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 900,
          }}
        >
          {fighter.name
            .split(" ")
            .map((x) => x[0])
            .slice(0, 2)
            .join("")}
        </span>
      </div>
    );
  }

  return (
    <img
      src={fighter.image}
      alt={fighter.name}
      onError={() => setError(true)}
      loading="lazy"
      className="h-full w-full object-cover grayscale contrast-[1.1]"
    />
  );
}

/* ============================================================
   IMAGE — HERO PHOTOGRAPH (1947)
============================================================ */

function HeroPhoto() {
  const [error, setError] = React.useState(false);

  if (error) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#2A241D]">
        <span
          className="px-6 text-center text-sm uppercase tracking-[.3em] text-[#F5EFE0]/40"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          15 August 1947
        </span>
      </div>
    );
  }

  return (
    <img
      src="/heroes/independence-day-1947.jpg"
      alt="India's first Independence Day, 15 August 1947"
      onError={() => setError(true)}
      loading="lazy"
      className="h-full w-full object-cover grayscale contrast-[1.1]"
    />
  );
}

/* ============================================================
   HEADER — MASTHEAD
============================================================ */

function Header() {
  return (
    <header className="relative border-b-[3px] border-[#1E1710] px-5 pb-5 pt-4 sm:px-8 lg:px-12">
      <Grain />

      <div className="relative z-30">
        <div
          className="flex flex-wrap justify-between gap-2 text-[8px] uppercase tracking-[.2em]"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          <span>Estd. 1947</span>
          <span>Price ₹5.00</span>
          <span>New Delhi · Registered Edition</span>
        </div>

        <div className="my-3">
          <Rule />
        </div>

        <div className="text-center">
          <p
            className="text-[9px] uppercase tracking-[.4em] opacity-60"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            Special Independence Edition
          </p>

          <h1
            className="mt-1 text-[clamp(2.6rem,9vw,6.5rem)] leading-none"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 900,
              letterSpacing: "-.03em",
            }}
          >
            The Real Times
          </h1>

          <p
            className="mx-auto mt-3 max-w-xl text-[10px] italic leading-[1.8] sm:text-xs"
            style={{ fontFamily: "'Libre Baskerville', serif" }}
          >
            80 years of freedom — carried forward one name, and countless
            unnamed ones, at a time.
          </p>
        </div>

        <div className="my-4">
          <Rule thick />
        </div>

        <div
          className="flex flex-wrap justify-between gap-2 text-[8px] uppercase tracking-[.2em] opacity-70"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          <span>Saturday, 15 August 2026</span>
          <span>Vol. LXXX · No. 01</span>
          <span>India · 1947 — 2026</span>
        </div>
      </div>
    </header>
  );
}

/* ============================================================
   HERO — FIRST PICTURE OF INDEPENDENCE
============================================================ */

function IndependenceHero() {
  return (
    <section className="relative border-b-[3px] border-[#1E1710] px-5 py-8 sm:px-8 lg:px-12">
      <Grain />

      <div className="relative z-30">
        <p
          className="text-center text-[8px] uppercase tracking-[.35em] opacity-50"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          The First Photograph
        </p>

        <h2
          className="mt-2 text-center text-[clamp(1.8rem,4.5vw,3.5rem)] leading-[.85]"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 900,
          }}
        >
          The Morning India Became Free
        </h2>

        <div className="relative mx-auto mt-6 aspect-[16/10] max-w-4xl overflow-hidden border-[3px] border-[#1E1710] shadow-[8px_8px_0_#1E1710]">
          <HeroPhoto />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <p
              className="text-[9px] uppercase tracking-[.2em] text-[#F5EFE0]/80"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              New Delhi, 15 August 1947
            </p>
            <p
              className="mt-1 text-[13px] italic text-[#F5EFE0]"
              style={{ fontFamily: "'Libre Baskerville', serif" }}
            >
              The tricolour rises over a free India for the first time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FIGHTER INTRO
============================================================ */

function FighterIntro() {
  return (
    <section className="relative border-b border-[#1E1710] px-5 py-8 sm:px-8 lg:px-12">
      <Grain />

      <div className="relative z-30 grid gap-7 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p
            className="text-[8px] uppercase tracking-[.3em] opacity-50"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            Archive · 001
          </p>

          <h2
            className="mt-3 text-[clamp(2.4rem,5vw,4.5rem)] leading-[.78]"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 900,
            }}
          >
            LIVES
            <br />
            OF
            <br />
            RESISTANCE
          </h2>
        </div>

        <div className="flex items-end">
          <p
            className="max-w-2xl text-justify text-[11px] leading-[1.9] sm:text-[12px]"
            style={{ fontFamily: "'Libre Baskerville', serif" }}
          >
            They came from different places. They spoke different languages.
            They believed in different methods. Some marched. Some wrote.
            Some organised. Some went underground. Some picked up arms.
            Some simply refused to stay silent.
            <br />
            <br />
            This is not an archive of events.
            <br />
            <br />
            <strong>
              It is an archive of the people who lived through them.
            </strong>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FIGHTER CARD
============================================================ */

function FighterCard({ fighter }: { fighter: FreedomFighter }) {
  return (
    <article className="ff-card flex flex-col border border-[#1E1710] bg-[#F5EFE0]">
      <div className="relative aspect-[1/1.02] overflow-hidden border-b border-[#1E1710]">
        <FighterImage fighter={fighter} />

        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

        <div className="absolute bottom-3 left-3 right-3">
          <p
            className="text-[7px] uppercase tracking-[.15em] text-[#F5EFE0]/70"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            {fighter.role}
          </p>

          <h3
            className="mt-1 text-[clamp(1.15rem,2vw,1.7rem)] leading-[.9] text-[#F5EFE0]"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 900,
            }}
          >
            {fighter.name}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-3.5">
        <div
          className="flex justify-between border-b border-[#1E1710]/30 pb-2 text-[7px] uppercase tracking-[.12em] opacity-55"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          <span>{fighter.years}</span>
          <span>Archive</span>
        </div>

        <p
          className="mt-3 text-[9px] leading-[1.65] opacity-80"
          style={{ fontFamily: "'Libre Baskerville', serif" }}
        >
          {fighter.struggle}
        </p>
      </div>
    </article>
  );
}

/* ============================================================
   FIGHTERS SECTION
============================================================ */

function FightersSection() {
  return (
    <section className="relative px-5 py-8 sm:px-8 lg:px-12">
      <Grain />

      <div className="relative z-30">
        <div className="mb-5 flex items-end justify-between border-b-[3px] border-[#1E1710] pb-4">
          <div>
            <p
              className="text-[8px] uppercase tracking-[.3em] opacity-50"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              Freedom Fighters
            </p>

            <h2
              className="mt-2 text-[clamp(2rem,4.5vw,3.8rem)] leading-[.8]"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 900,
              }}
            >
              THE FIGHTERS
            </h2>
          </div>

          <span
            className="text-[8px] uppercase tracking-[.2em] opacity-50"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            Their Stories
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {freedomFighters.map((fighter) => (
            <FighterCard key={fighter.name} fighter={fighter} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   ROLL OF HONOUR — 100 MORE NAMES
============================================================ */

function NamesRoll() {
  return (
    <section className="relative border-b-[3px] border-[#1E1710] px-5 py-8 sm:px-8 lg:px-12">
      <Grain />

      <div className="relative z-30">
        <div className="mb-5 border-b border-[#1E1710]/40 pb-4 text-center">
          <p
            className="text-[8px] uppercase tracking-[.35em] opacity-50"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            Archive · 001.B — Roll of Honour
          </p>

          <h2
            className="mt-2 text-[clamp(1.8rem,4vw,3.2rem)] leading-[.85]"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 900,
            }}
          >
            A HUNDRED MORE WHO FOUGHT
          </h2>

          <p
            className="mx-auto mt-3 max-w-xl text-[10px] italic leading-[1.8]"
            style={{ fontFamily: "'Libre Baskerville', serif" }}
          >
            No card could hold every name. These belong here too.
          </p>
        </div>

        <div
          className="columns-2 gap-x-6 text-[9px] uppercase leading-[2.1] tracking-[.03em] opacity-80 sm:columns-3 lg:columns-4 xl:columns-5"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          {moreFreedomFighters.map((name) => (
            <p key={name} className="break-inside-avoid border-b border-[#1E1710]/15 py-0.5">
              {name}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   LETTER — TO THOSE NOT PICTURED
============================================================ */

function LetterSection() {
  return (
    <section className="relative overflow-hidden px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <Grain />

      <div className="relative z-30 mx-auto max-w-5xl border border-[#1E1710] bg-[#EFE6D3] p-5 shadow-[7px_7px_0_#1E1710] sm:p-8 lg:p-12">
        <div className="mb-7 flex items-start justify-between border-b border-[#1E1710]/40 pb-4">
          <div>
            <p
              className="text-[8px] uppercase tracking-[.3em] opacity-50"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              Archive · 003
            </p>

            <h2
              className="mt-2 text-[clamp(2rem,4.5vw,4rem)] leading-[.78]"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 900,
              }}
            >
              TO THE ONES
              <br />
              NOT PICTURED.
            </h2>
          </div>

          <span
            className="hidden text-[8px] uppercase tracking-[.2em] opacity-50 sm:block"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            15 · 08 · 2026
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[.3fr_1fr]">
          <div>
            <p
              className="text-[9px] uppercase tracking-[.2em] opacity-50"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              Dear
            </p>

            <p
              className="mt-2 text-[clamp(1.15rem,2.3vw,1.8rem)] italic"
              style={{ fontFamily: "'Libre Baskerville', serif" }}
            >
              Those whose faces never made it onto these pages,
            </p>
          </div>

          <div
            className="text-[11px] leading-[1.95] sm:text-[12px]"
            style={{ fontFamily: "'Libre Baskerville', serif" }}
          >
            <p>
              We know a few of your names, even if we could not fit you here.
              <strong> Khudiram Bose</strong>, hanged at eighteen.{" "}
              <strong>Kanaklata Barua</strong>, shot at seventeen while
              carrying the flag. <strong>Preetilata Waddedar</strong>, who
              chose death over capture. <strong>Velu Nachiyar</strong>, who
              fought decades before the country had a word for freedom.{" "}
              <strong>Rani Gaidinliu</strong>, who led a movement from the
              hills while still a teenager. <strong>Tirot Sing</strong>, who
              resisted from Meghalaya. <strong>Peer Ali Khan</strong>, hanged
              in a Patna bazaar for refusing to name his comrades.
            </p>

            <p className="mt-5">
              And there were thousands more — nameless in our textbooks,
              unnumbered in our archives, uncounted in our memory.
            </p>

            <p className="mt-5">
              We could not print every name. But we can promise this much:
              the freedom we live in was never carried by a handful of
              people. It was carried by all of you.
            </p>

            <p className="mt-5">
              Wherever your names are lost, we remember that you existed.
            </p>

            <p className="mt-7 text-right text-[clamp(1.05rem,1.9vw,1.4rem)] italic">
              With gratitude,
              <br />
              <span className="font-semibold">A generation born free.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   END
============================================================ */

function EndSection() {
  return (
    <section className="relative border-t-[3px] border-[#1E1710] px-5 py-14 text-center sm:px-8 lg:px-12 lg:py-20">
      <Grain />

      <div className="relative z-30">
        <p
          className="text-[8px] uppercase tracking-[.35em] opacity-50"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          Independence Special Edition · 80 Years of Freedom
        </p>

        <h2
          className="mt-5 text-[clamp(3rem,7vw,6.5rem)] leading-[.7]"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 900,
            letterSpacing: "-.055em",
          }}
        >
          FREEDOM
          <br />
          IS A
          <br />
          CONTINUATION.
        </h2>

        <div className="mx-auto my-8 max-w-lg">
          <Rule />
        </div>

        <p
          className="mx-auto max-w-xl text-[9px] uppercase leading-[1.8] tracking-[.15em] opacity-55"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          Remember the people.
          <br />
          Remember the struggle.
          <br />
          Remember what came after.
        </p>
      </div>
    </section>
  );
}

/* ============================================================
   MAIN COMPONENT
============================================================ */

export default function IndependenceNewspaper() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F5EFE0] text-[#1E1710]">
      <style>{fonts}</style>

      <Header />

      {/* FIRST PICTURE OF INDEPENDENCE */}
      <IndependenceHero />

      {/* FREEDOM FIGHTERS */}
      <FighterIntro />
      <FightersSection />
      <NamesRoll />

      {/* EMOTIONAL LETTER — TO THOSE NOT PICTURED */}
      <LetterSection />

      {/* FINAL */}
      <EndSection />
    </main>
  );
}