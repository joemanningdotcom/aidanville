import Link from "next/link";
import { footer, site } from "@/config/site";
import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="bg-oak text-cream">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-5 px-5 py-12 sm:px-8">
        <Link
          href="/"
          className="logo-plate inline-flex rounded-xl px-2.5 py-1.5 outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-oak"
        >
          <Logo className="h-11 w-auto" />
        </Link>
        <p className="max-w-xl text-lg leading-relaxed">{footer.serving}</p>
        <p className="text-sm font-semibold">
          © {site.copyrightYear} {site.name}
        </p>
      </div>
    </footer>
  );
}
