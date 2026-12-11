/**
 * Лінія, що малюється зліва направо, коли заходить в екран. Замінює рамку border-t / border-b блока.
 * Батько має клас `relative`. Працює всередині `PageMotion`.
 */
export function Rule({ edge = "bottom", className = "bg-line" }: { edge?: "top" | "bottom"; className?: string }) {
  return (
    <span
      aria-hidden="true"
      data-motion="line"
      className={`absolute inset-x-0 h-0.5 origin-left ${edge === "top" ? "top-0" : "bottom-0"} ${className}`}
    />
  );
}
