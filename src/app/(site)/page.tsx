import { PageTransition } from "@/components/motion/PageTransition";
import { Reveal } from "@/components/motion/Reveal";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Work } from "@/components/sections/Work";

export default function Home() {
  return (
    /* Секції по порядку з docs/homepage.md; відстань між ними — токен розкладки section.
       Секції під першим екраном з'являються при скролі (Reveal). */
    <PageTransition>
      <main className="flex flex-col gap-section pb-section">
        <Hero />
        <Reveal>
          <Process />
        </Reveal>
        <Reveal>
          <Work />
        </Reveal>
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
    </PageTransition>
  );
}
