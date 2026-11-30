import type { Metadata } from "next";
import { Anton, Bangers, Cinzel, Inter } from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/components/PortfolioContext";
import { LoaderCurtain } from "@/components/LoaderCurtain";
import { FixedChrome } from "@/components/FixedChrome";
import { CustomCursor } from "@/components/CustomCursor";
import { WebField } from "@/components/WebField";
import { SoundFX } from "@/components/SoundFX";
import { ComicMode } from "@/components/ComicMode";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const bangers = Bangers({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bangers",
  display: "swap",
});

const cinzel = Cinzel({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Niranjan Katwal — Developer & Systems Builder",
  description:
    "Dark, scroll-transforming portfolio of Niranjan Katwal. Developer and systems builder based in Kathmandu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${bangers.variable} ${cinzel.variable} ${inter.variable}`}
    >
      <body>
        <PortfolioProvider>
          <CustomCursor />
          <WebField />
          <SoundFX />
          <ComicMode />
          <LoaderCurtain />
          <FixedChrome />
          <div className="relative min-h-screen">{children}</div>
        </PortfolioProvider>
      </body>
    </html>
  );
}
