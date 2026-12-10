import type { Metadata } from "next";
import Link from "next/link";
import { site, thanks } from "@/config/site";

export const metadata: Metadata = {
  title: "Message sent",
  robots: { index: false, follow: false },
};

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

export default function ThanksPage() {
  return (
    <section className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto w-full max-w-2xl">
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          {thanks.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed">{thanks.body}</p>
        <p className="mt-4 text-lg">
          <a
            href={`mailto:${site.email}`}
            className={`font-semibold underline underline-offset-4 ${focusRing} rounded-md`}
          >
            {site.email}
          </a>
        </p>
        <p className="mt-8">
          <Link href="/" className={`btn-solid ${focusRing}`}>
            {thanks.home}
          </Link>
        </p>
      </div>
    </section>
  );
}
