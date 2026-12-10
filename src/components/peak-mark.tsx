import { PEAK_PATH, PEAK_VIEWBOX } from "@/brand/peak";

type PeakMarkProps = {
  className?: string;
  /** When set, the mark is announced to screen readers. Decorative marks stay silent. */
  title?: string;
  /** Screen-pixel stroke. The line does not get thicker as the mark grows. */
  strokeWidth?: number;
};

export function PeakMark({
  className,
  title,
  strokeWidth = 2.75,
}: PeakMarkProps) {
  return (
    <svg
      viewBox={PEAK_VIEWBOX}
      fill="none"
      className={className}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path
        d={PEAK_PATH}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
