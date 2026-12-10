import Image from "next/image";

type LogoProps = {
  className?: string;
  priority?: boolean;
};

/**
 * Transparent Ai / DANVILLE mark. Both files are 415×384.
 * Dark theme uses cream wordmark; light theme uses the oak wordmark.
 */
export function Logo({ className = "h-12 w-auto", priority = false }: LogoProps) {
  return (
    <span className={`inline-flex ${className}`}>
      <Image
        src="/brand/logo-dark.png"
        alt="AI Danville"
        width={415}
        height={384}
        priority={priority}
        unoptimized
        className="theme-logo-dark h-full w-auto"
      />
      <Image
        src="/brand/logo.png"
        alt=""
        width={415}
        height={384}
        priority={priority}
        unoptimized
        aria-hidden
        className="theme-logo-light h-full w-auto"
      />
    </span>
  );
}
