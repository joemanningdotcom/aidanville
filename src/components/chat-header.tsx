import Link from "next/link";
import { chatPage } from "@/config/chat";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

export function ChatHeader() {
  return (
    <header className="shrink-0 border-t-[3px] border-t-gold border-b border-b-line bg-canvas">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-4 py-2">
        <Link href="/" className={`inline-flex rounded-md ${focusRing}`}>
          <Logo priority className="h-9 w-auto" />
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className={`rounded-md px-2 py-2 text-sm font-semibold underline-offset-4 hover:underline ${focusRing}`}
          >
            {chatPage.siteLink}
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
