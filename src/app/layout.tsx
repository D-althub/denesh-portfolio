import type { Metadata, Viewport } from "next";
import {
  Space_Grotesk,
  Inter,
  Cinzel,
  Instrument_Serif,
  JetBrains_Mono,
  Bodoni_Moda,
} from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

// Display serif — Instrument Serif brings the editorial, cinematic headline feel
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

// Mono — credit blocks, timecodes, section numbers
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

// Logo — high-contrast cinema title serif (variable font)
const bodoniModa = Bodoni_Moda({
  variable: "--font-logo",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DENESH SATYA SAI — Independent Filmmaker, Writer & Director",
  description:
    "The living studio of Denesh Satya Sai. A 3D cinematic portfolio of writing, direction, and stories that stay with you.",
  keywords: [
    "Filmmaker",
    "Writer",
    "Director",
    "Storyteller",
    "Denesh Satya Sai",
    "DSS Studio",
    "Cinematic Portfolio",
    "3D Portfolio",
  ],
  openGraph: {
    title: "DENESH SATYA SAI — Stories That Stay With You",
    description:
      "Writer • Director • Storyteller. A 3D cinematic portfolio.",
    type: "website",
  },
  icons: {
    icon: "/images/logo-icon.png",
    shortcut: "/images/logo-icon.png",
    apple: "/images/logo-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

import { Providers } from "@/components/Providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${cinzel.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${bodoniModa.variable} h-full antialiased dark`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-ink text-bone font-sans"
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
