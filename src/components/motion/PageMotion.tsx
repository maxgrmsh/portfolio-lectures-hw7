"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

/** Затримка між сусідніми елементами, що зайшли в екран разом, і її межа для довгих списків. */
const STEP = 0.08;
const MAX_STEPS = 8;

type Vars = gsap.TweenVars;

/** Види появи: значення атрибута `data-motion` → звідки й куди рухається елемент. */
const effects: Record<string, [from: Vars, to: Vars]> = {
  rise: [{ opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }],
  card: [{ opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }],
  line: [{ scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power3.inOut" }],
  image: [{ clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power3.inOut" }],
  draw: [{ clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, ease: "power2.inOut" }],
  pop: [{ opacity: 0, scale: 0.6, rotate: -10 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.5, ease: "back.out(2)" }],
};

/** Заголовок виїжджає по словах з-під невидимого краю. */
function revealWords(el: HTMLElement, delay: number) {
  const split = SplitText.create(el, { type: "words", mask: "words" });
  // Запас навколо слова: інакше край обрізає хвостик «й» і останню літеру.
  gsap.set(split.masks, { padding: "0.15em 0.08em", margin: "-0.15em -0.08em" });
  gsap.fromTo(
    split.words,
    { yPercent: 130 },
    { yPercent: 0, duration: 0.7, stagger: 0.06, ease: "power3.out", delay, onComplete: () => split.revert() },
  );
}

/**
 * Рух сторінки: `<main>`, що показує елементи з атрибутом `data-motion`, коли вони заходять в екран.
 * Працює і для першого екрана, і для секцій нижче. Елементи, що зайшли разом, ідуть по черзі.
 * `data-parallax` на рамці з картинкою — картинка повільно їде всередині рамки за скролом.
 *
 * До появи елементи ховає CSS (globals.css, «Рух»), щоб вони не блимали до запуску JS.
 * Показане позначаємо атрибутом `data-shown`: React його не чіпає, тож після повернення на сторінку вміст видно.
 */
export function PageMotion({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const root = ref.current;
      if (!root || !contextSafe) return;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const known = new Set<HTMLElement>();
      const firstScreen: HTMLElement[] = [];

      const show = (el: HTMLElement, delay: number) => {
        el.dataset.shown = "";
        if (still) {
          gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.4, delay, clearProps: "opacity" });
          return;
        }
        const kind = el.dataset.motion ?? "rise";
        if (kind === "words") return revealWords(el, delay);
        const [from, to] = effects[kind] ?? effects.rise;
        gsap.fromTo(el, from, { ...to, delay, clearProps: Object.keys(from).map((k) => (k === "opacity" || k === "clipPath" ? k : "transform")).join(",") });
      };

      const register = contextSafe(() => {
        const fresh = gsap.utils.toArray<HTMLElement>("[data-motion]:not([data-shown])", root).filter((el) => !known.has(el));
        if (fresh.length === 0) return;
        const visible: HTMLElement[] = [];
        const below: HTMLElement[] = [];
        fresh.forEach((el) => {
          known.add(el);
          const top = el.getBoundingClientRect().top;
          if (top + window.scrollY < window.innerHeight) firstScreen.push(el);
          (top < window.innerHeight * 0.88 ? visible : below).push(el);
        });
        // Що вже на екрані, з'являється одразу: ScrollTrigger починає на пів секунди пізніше, і екран був би порожнім.
        visible.forEach((el, i) => show(el, Math.min(i, MAX_STEPS) * STEP));
        if (below.length === 0) return;
        ScrollTrigger.batch(below, {
          // clamp: те, що внизу сторінки й не доскролюється до 88% висоти, усе одно з'явиться.
          start: "clamp(top 88%)",
          once: true,
          onEnter: contextSafe((batch: Element[]) => {
            batch.forEach((el, i) => show(el as HTMLElement, Math.min(i, MAX_STEPS) * STEP));
          }),
        });
      });

      const parallax = contextSafe(() => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]", root).forEach((frame) => {
          const img = frame.querySelector("img");
          if (!img) return;
          gsap.fromTo(
            img,
            { scale: 1.16, yPercent: -7 },
            {
              scale: 1.16,
              yPercent: 7,
              ease: "none",
              scrollTrigger: { trigger: frame, start: "clamp(top bottom)", end: "clamp(bottom top)", scrub: true },
            },
          );
        });
      });

      // Міряємо на наступному кадрі: під час переходу між сторінками Next ще не повернув скрол нагору.
      const frame = requestAnimationFrame(() => {
        register();
        if (!still) parallax();
        root.dataset.motionReady = "";
      });
      // Частина сторінки може прийти пізніше (Suspense, превʼю): її теж беремо в роботу.
      const observer = new MutationObserver(() => register());
      observer.observe(root, { childList: true, subtree: true });

      return () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        // Наступного разу перший екран зіграє знову, а все показане нижче лишиться видимим.
        firstScreen.forEach((el) => delete el.dataset.shown);
      };
    },
    { scope: ref },
  );

  return (
    <main ref={ref} data-motion-root="" className={className}>
      {children}
    </main>
  );
}
