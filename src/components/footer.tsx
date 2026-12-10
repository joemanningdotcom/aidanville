import { footer, site } from "@/config/site";
import { Wordmark } from "@/components/wordmark";

export function Footer() {
  return (
    <footer className="bg-oak text-cream">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-5 px-5 py-12 sm:px-8">
        <Wordmark tone="cream" />
        <p className="max-w-xl text-lg leading-relaxed">{footer.serving}</p>
        <p className="text-sm font-semibold">
          © {site.copyrightYear} {site.name}
        </p>
      </div>
    </footer>
  );
}
