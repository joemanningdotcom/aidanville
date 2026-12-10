import Image from "next/image";

type LogoProps = {
  className?: string;
  priority?: boolean;
};

/**
 * Transparent Ai / DANVILLE mark. The file is 415×384, about 8× a 48px header.
 */
export function Logo({ className = "h-12 w-auto", priority = false }: LogoProps) {
  return (
    <Image
      src="/brand/logo.png"
      alt="AI Danville"
      width={415}
      height={384}
      priority={priority}
      unoptimized
      className={className}
    />
  );
}
