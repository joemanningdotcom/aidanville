import type { Metadata, Viewport } from "next";
import { Nunito, Source_Sans_3 } from "next/font/google";
import { ChatHeader } from "@/components/chat-header";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SiteChrome } from "@/components/site-chrome";
import { site } from "@/config/site";
import { getMetadataBase } from "@/lib/metadata";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: `${site.name} — Local tech and AI consulting in Danville`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.owner }],
  alternates: { canonical: site.canonicalUrl },
  openGraph: {
    type: "website",
    url: site.canonicalUrl,
    siteName: site.name,
    title: `${site.name} — Local tech and AI consulting in Danville`,
    description: site.description,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Local tech and AI consulting in Danville`,
    description: site.description,
    images: ["/twitter-image"],
  },
  robots: { index: true, follow: true },
  formatDetection: { email: false, telephone: false },
  other: {
    "business-profile-verification": "L2aTRcHlWPtYn8Tal4WuWSmyNodHQ5vwuzwXcNYrRwQ",
  },
};

export const viewport: Viewport = {
  themeColor: "#1F3127",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const themeBoot = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light")t="dark";var d=document.documentElement;d.setAttribute("data-theme",t);d.style.colorScheme=t;var color=t==="light"?"#FBF7EE":"#1F3127";var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",color);var s=document.querySelector('meta[name="color-scheme"]');if(s)s.setAttribute("content",t);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${nunito.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans text-ink" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteChrome header={<Header />} footer={<Footer />} chatHeader={<ChatHeader />}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
