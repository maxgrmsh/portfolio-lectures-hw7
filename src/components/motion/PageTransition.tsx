import { ViewTransition, type ReactNode } from "react";

/**
 * Легке перетікання між сторінками: стара проявляється в нову (View Transitions браузера, без GSAP).
 * Ставиться в кожній page.tsx, а не в layout: layout не змінюється при переході.
 * `default="none"` — інші оновлення на сторінці (наприклад, надсилання форми) не анімуються.
 * Тривалість — у globals.css (`page-fade`). Де браузер цього не вміє, сторінка просто міняється.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-fade" exit="page-fade" default="none">
      {children}
    </ViewTransition>
  );
}
