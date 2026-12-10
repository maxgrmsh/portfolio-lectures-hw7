"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export interface RevealProps {
  children: ReactNode;
  /** З'являється не весь блок, а по черзі його частини з атрибутом `data-reveal-item` (картки кейсів). */
  cards?: boolean;
}

/**
 * Плавна поява при скролі: трохи піднімається і проявляється, один раз.
 * Якщо в системі вимкнено рух (`prefers-reduced-motion`), лише проявляється, без зсуву.
 * Те, що вже на екрані (або вище) під час завантаження, не ховаємо: інакше воно б блимнуло.
 * Ховаємо лише прозорістю, тож вміст лишається доступним з клавіатури й для екранних читалок.
 */
export function Reveal({ children, cards = false }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Нещодавні сторінки Next ховає, а не знищує: при поверненні на них поява не повторюється.
  // Давнішу сторінку Next будує заново, і там поява буде знову.
  const shown = useRef(new WeakSet<Element>());

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const queries = { move: "(prefers-reduced-motion: no-preference)", still: "(prefers-reduced-motion: reduce)" };
      mm.add(queries, (context) => {
        const shift = context.conditions?.still ? {} : { y: 24 };
        let hidden: HTMLElement[] = [];
        const setup = () => {
          const el = ref.current;
          if (!el) return;
          const targets = cards ? gsap.utils.toArray<HTMLElement>("[data-reveal-item]", el) : [el];
          const waiting = targets.filter((target) => {
            if (shown.current.has(target)) return false;
            if (target.getBoundingClientRect().top >= window.innerHeight) return true;
            shown.current.add(target);
            return false;
          });
          if (waiting.length === 0) return;
          // До появи блок лише прозорий, без зсуву: інакше перехід за посиланням #id зупинявся б на 24px вище.
          hidden = waiting;
          gsap.set(waiting, { opacity: 0 });
          // batch: усе, що зайшло в екран разом (ряд карток), з'являється по черзі.
          ScrollTrigger.batch(waiting, {
            // clamp: блок унизу сторінки, який не доскролити до 85% висоти, все одно з'явиться.
            start: "clamp(top 85%)",
            once: true,
            onEnter: (batch) => {
              batch.forEach((target) => shown.current.add(target));
              context.add(() => {
                gsap.fromTo(
                  batch,
                  { opacity: 0, ...shift },
                  {
                    opacity: 1,
                    ...("y" in shift && { y: 0 }),
                    duration: 0.4,
                    stagger: 0.1,
                    ease: "power2.out",
                    clearProps: "opacity,transform",
                  },
                );
              });
            },
          });
        };
        // Міряємо на наступному кадрі: під час переходу між сторінками Next ще не повернув скрол нагору.
        const frame = requestAnimationFrame(() => context.add(setup));
        return () => {
          cancelAnimationFrame(frame);
          // Коли Next ховає сторінку, GSAP відкочує анімації й може лишити opacity: 0.
          // Прибираємо свої стилі самі, інакше після повернення вже показаний блок був би невидимим.
          hidden.forEach((target) => {
            ["opacity", "transform", "translate", "rotate", "scale"].forEach((prop) => target.style.removeProperty(prop));
          });
        };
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
