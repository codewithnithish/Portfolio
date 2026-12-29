import type { Metadata } from "next";
import { IBM_Plex_Mono, Press_Start_2P } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const pressStart = Press_Start_2P({
  variable: "--font-press-start",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: `${portfolioData.name} — Retro Portfolio`,
  description: portfolioData.summary,
  openGraph: {
    title: `${portfolioData.name} — ${portfolioData.role}`,
    description: portfolioData.summary,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ibmPlexMono.variable} ${pressStart.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#0b0a09] text-[#f5efe4] selection:bg-[#d4af37] selection:text-[#0b0a09]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
