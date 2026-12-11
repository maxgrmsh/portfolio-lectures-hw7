import { PageTransition } from "@/components/motion/PageTransition";
import { PageMotion } from "@/components/motion/PageMotion";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Work } from "@/components/sections/Work";

export default function Home() {
  return (
    /* Секції по порядку з docs/homepage.md; відстань між ними — токен розкладки section.
       Елементи з data-motion у секціях з'являються по черзі (PageMotion). */
    <PageTransition>
      <PageMotion className="flex flex-col gap-section pb-section">
        <Hero />
          <Process />
          <Work />
          <About />
          <Contact />
      </PageMotion>
    </PageTransition>
  );
}
