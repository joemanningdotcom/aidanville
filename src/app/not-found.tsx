import type { Metadata } from "next";
import Link from "next/link";
import { notFoundCopy } from "@/config/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

export default function NotFound() {
  return (
    <section className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto w-full max-w-2xl">
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          {notFoundCopy.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed">{notFoundCopy.body}</p>
        <p className="mt-8">
          <Link href="/" className={`btn-solid ${focusRing}`}>
            {notFoundCopy.home}
          </Link>
        </p>
      </div>
    </section>
  );
}
