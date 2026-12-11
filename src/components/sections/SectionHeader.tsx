import { Rule } from "@/components/motion/Rule";
import type { ReactNode } from "react";

export interface SectionHeaderProps {
  /** id заголовка: на нього посилається aria-labelledby секції. */
  id: string;
  /** Номер секції на сторінці («02»), продовжує мітку «01» першого екрана. */
  index: string;
  /** Коротка мітка над заголовком. */
  label: string;
  /** Заголовок секції. */
  title: string;
  /** Підзаголовок: на 1024 і ширше стоїть праворуч від заголовка. */
  children?: ReactNode;
}

/**
 * Шапка секції головної: лінія зверху, номер і мітка моноширинним, великий заголовок.
 * 375 і 768: усе одне під одним; від 1024 підзаголовок праворуч.
 */
export function SectionHeader({ id, index, label, title, children }: SectionHeaderProps) {
  return (
    <div className="relative flex flex-col gap-6 pt-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
      <Rule edge="top" className="bg-ink" />
      <div className="flex flex-col gap-4">
        <p data-motion="rise" className="flex items-center gap-2 font-mono text-label uppercase text-accent">
          <span className="border-thin border-accent px-2 text-caption">{index}</span>
          <span>{label}</span>
        </p>
        <h2 id={id} data-motion="words" className="font-mono text-headline text-ink">
          {title}
        </h2>
      </div>
      {children && <div data-motion="rise" className="font-sans text-lead text-ink-muted lg:max-w-md">{children}</div>}
    </div>
  );
}
