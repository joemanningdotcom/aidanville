import Link from "next/link";
import { Logo } from "@/components/logo";
import { aiHelpTowns } from "@/config/ai-help";
import { aiTimeSaver } from "@/config/ai-time-saver";
import { starterPackPages, starterPacks } from "@/config/starter-packs";
import { footer, hero, site } from "@/config/site";
import { whichAiTool } from "@/config/which-ai-tool";

const footerLink =
  "rounded-md font-semibold text-cream underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-oak";

const footerLinks = [
  { href: "/chat", label: "Chat" },
  { href: "/websites", label: "Websites" },
  { href: "/pricing", label: "Pricing" },
  { href: "/start", label: "Which option fits" },
  { href: "/faq", label: "Questions" },
  { href: "/tech", label: "Tech consulting" },
  { href: "/ai", label: "AI consulting" },
  { href: "/ai-help", label: "AI help in the Tri-Valley" },
  { href: starterPacks.path, label: starterPacks.navLabel },
  { href: whichAiTool.path, label: whichAiTool.title },
  { href: aiTimeSaver.path, label: aiTimeSaver.title },
  { href: "/#contact", label: hero.cta },
] as const;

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
        <nav aria-label="On this site">
          <ul className="flex flex-col gap-2">
            {footerLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={footerLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="starter-packs">
          <p id="starter-packs" className="font-semibold">
            {starterPacks.navLabel}
          </p>
          <ul className="mt-2 flex flex-col gap-2">
            {starterPackPages.map((page) => (
              <li key={page.path}>
                <Link href={page.path} className={footerLink}>
                  {page.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="areas-we-serve">
          <p id="areas-we-serve" className="font-semibold">
            {footer.areasLabel}
          </p>
          <ul className="mt-2 flex flex-row flex-wrap gap-x-5 gap-y-2">
            {aiHelpTowns.map((town) => (
              <li key={town.slug}>
                <Link href={town.path} className={footerLink}>
                  {town.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="max-w-xl text-lg leading-relaxed">{footer.serving}</p>
        <p className="text-sm font-semibold">
          © {site.copyrightYear} {site.name}
        </p>
      </div>
    </footer>
  );
}
