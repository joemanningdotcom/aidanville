import type { Metadata } from "next";
import { Bodoni_Moda, Karla } from "next/font/google";
import "@/components/demos/demos.css";

const display = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-ff-display",
  display: "swap",
});

const body = Karla({
  subsets: ["latin"],
  variable: "--font-ff-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fig & Foil (demo)",
  description: "Fictional hair salon demo site by AI Danville. Not a real salon.",
  robots: { index: false, follow: false },
};

export default function FigFoilLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`demo-fig ${display.variable} ${body.variable}`}>
      {children}
    </div>
  );
}
