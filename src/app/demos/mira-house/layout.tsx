import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "@/components/demos/demos.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-mh-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-mh-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mira House Pilates (demo)",
  description:
    "Fictional boutique Pilates studio demo site by AI Danville. Not a real studio.",
  robots: { index: false, follow: false },
};

export default function MiraHouseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`demo-mira ${display.variable} ${body.variable}`}>
      {children}
    </div>
  );
}
