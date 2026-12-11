import { PageTransition } from "@/components/motion/PageTransition";
import { PageMotion } from "@/components/motion/PageMotion";
import { ContactChannels } from "@/components/sections/ContactChannels";
import { ContactFaq } from "@/components/sections/ContactFaq";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactIntro } from "@/components/sections/ContactIntro";
import { ContactSteps } from "@/components/sections/ContactSteps";

export default function ContactPage() {
  return (
    /* Секції по порядку з docs/contact.md; відстань між ними — токен розкладки section. */
    <PageTransition>
      <PageMotion className="flex flex-col gap-section pb-section">
        <ContactIntro />
          <ContactChannels />
          <ContactSteps />
          <ContactFormSection />
          <ContactFaq />
      </PageMotion>
    </PageTransition>
  );
}
