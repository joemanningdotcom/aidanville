import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "@/components/demos/demos.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-cj-display",
  display: "swap",
});

const body = Outfit({
  subsets: ["latin"],
  variable: "--font-cj-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Copper & Joist Remodeling (demo)",
  description:
    "Fictional residential remodeling demo site by AI Danville. Not a real contractor.",
  robots: { index: false, follow: false },
};

export default function CopperJoistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`demo-copper ${display.variable} ${body.variable}`}>
      {children}
    </div>
  );
}
