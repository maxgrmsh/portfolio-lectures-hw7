"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Плавна поява блоку при скролі: трохи піднімається і проявляється, один раз.
 * Блок, який уже на екрані (або вище) під час завантаження, не ховаємо: інакше він би блимнув.
 * Ховаємо лише прозорістю, тож блок лишається доступним з клавіатури й для екранних читалок.
 */
export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  // Нещодавні сторінки Next ховає, а не знищує: при поверненні на них поява не повторюється.
  // Давнішу сторінку Next будує заново, і там поява буде знову.
  const shown = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", (context) => {
        const setup = () => {
          const el = ref.current;
          if (!el || shown.current) return;
          if (el.getBoundingClientRect().top < window.innerHeight) {
            shown.current = true;
            return;
          }
          // До появи блок лише прозорий, без зсуву: інакше перехід за посиланням #id зупинявся б на 24px вище.
          gsap.set(el, { opacity: 0 });
          gsap.fromTo(
            el,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "opacity,transform",
              onStart: () => {
                shown.current = true;
              },
              // clamp: блок унизу сторінки, який не доскролити до 85% висоти, все одно з'явиться.
              scrollTrigger: { trigger: el, start: "clamp(top 85%)", once: true },
            },
          );
        };
        // Міряємо на наступному кадрі: під час переходу між сторінками Next ще не повернув скрол нагору.
        const frame = requestAnimationFrame(() => context.add(setup));
        return () => cancelAnimationFrame(frame);
      });
    },
    { scope: ref },
  );

  // empty:hidden: секція без вмісту (немає кейсів) не лишає зайвий проміжок.
  return (
    <div ref={ref} className="empty:hidden">
      {children}
    </div>
  );
}
