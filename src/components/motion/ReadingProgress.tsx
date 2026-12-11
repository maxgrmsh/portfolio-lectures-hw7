"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Смужка прогресу читання вгорі екрана: росте разом зі скролом сторінки. */
export function ReadingProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.fromTo(
        ref.current,
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "max", scrub: true } },
      );
    },
    { scope: ref },
  );
  return (
    <div aria-hidden="true" ref={ref} className="fixed inset-x-0 top-0 z-30 h-1 origin-left scale-x-0 bg-accent motion-reduce:hidden" />
  );
}
