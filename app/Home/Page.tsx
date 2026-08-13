import FreedomFightersSection from "@/components/Client/FreedomFighters";
import Hero from "@/components/Client/Hero";
import Introduction from "@/components/Client/Introduction";
import IndiaJourney from "@/components/Client/Special";
import WhatTheyTaughtUs from "@/components/Client/WhatTheyTaughtUs";

export default function Home() {
  return (
    <main>
     <Hero />
     <Introduction />
     <FreedomFightersSection />
     <WhatTheyTaughtUs />
     <IndiaJourney />
      
    </main>
  );
}