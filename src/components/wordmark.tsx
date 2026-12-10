import { PeakMark } from "@/components/peak-mark";

type WordmarkProps = {
  tone?: "oak" | "cream";
  size?: "sm" | "md";
  className?: string;
};

const sizes = {
  sm: {
    mark: "mb-1 h-7 w-[9.6rem]",
    word: "text-[1.7rem]",
  },
  md: {
    mark: "mb-1.5 h-10 w-[13.25rem]",
    word: "text-[2.35rem]",
  },
} as const;

export function Wordmark({
  tone = "oak",
  size = "sm",
  className,
}: WordmarkProps) {
  const text = tone === "cream" ? "text-cream" : "text-oak";
  const sizing = sizes[size];

  return (
    <span className={`inline-flex flex-col items-center ${className ?? ""}`}>
      <PeakMark className={`${sizing.mark} text-gold`} strokeWidth={2.5} />
      <span
        className={`font-display font-extrabold leading-none tracking-tight ${text} ${sizing.word}`}
      >
        <span className="sr-only">AI Danville</span>
        <span aria-hidden="true">
          D<span className="text-gold">a</span>nv<span className="text-gold">i</span>
          lle
        </span>
      </span>
    </span>
  );
}
