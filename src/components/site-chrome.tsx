"use client";

import { usePathname } from "next/navigation";

export function SiteChrome({
  header,
  footer,
  chatHeader,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  chatHeader: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const chat = pathname === "/chat";
  const standaloneDemo = pathname.startsWith("/demos/") && pathname !== "/demos/";

  if (standaloneDemo) {
    return children;
  }

  if (chat) {
    return (
      <div className="flex h-dvh flex-col">
        {chatHeader}
        <main id="main" className="flex min-h-0 flex-1 flex-col">
          {children}
        </main>
      </div>
    );
  }

  return (
    <>
      {header}
      <main id="main" className="flex-1">
        {children}
      </main>
      {footer}
    </>
  );
}
