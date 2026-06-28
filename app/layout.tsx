import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/data";
import MouseSpotlight from "@/components/MouseSpotlight";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.name} — AI Engineer, Autonomous Systems for Business`,
  description: siteConfig.tagline,
  keywords: [
    "AI Engineer",
    "Agentic AI",
    "Multi-Agent Systems",
    "LangGraph",
    "MCP",
    "RAG",
    "AI Automation",
    "Sushant Bansal",
  ],
  openGraph: {
    title: `${siteConfig.name} — AI Engineer`,
    description: siteConfig.tagline,
    type: "website",
  },
  metadataBase: undefined,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="bg-bg text-ink antialiased">
        <MouseSpotlight />
        {children}
      </body>
    </html>
  );
}
