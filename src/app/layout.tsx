import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import Header from "@/components/Header";
import Effects from "@/components/Effects";
import { profile } from "@/data/site";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], weight: ["600", "700", "800"], variable: "--f-display", display: "swap" });
const body = Inter({ subsets: ["latin", "latin-ext"], variable: "--f-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], variable: "--f-mono", display: "swap" });

export const metadata: Metadata = {
  // Domeniul final (pentru link-urile de preview pe social media): SITE_URL=https://domeniul-tau.ro npm run build
  metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
  title: { default: `${profile.fullName} — Software Engineer · DevOps · Linux & Security`, template: `%s — ${profile.name}` },
  description: profile.intro,
  authors: [{ name: profile.fullName, url: profile.github }],
  openGraph: {
    title: `${profile.fullName} — CV & portofoliu`,
    description: profile.intro,
    type: "profile",
    locale: "ro_RO",
    images: ["/projects/bgw/desktop.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#0b0a10", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <div className="grain" aria-hidden="true" />
        <Header />
        <main>{children}</main>
        <Effects />
      </body>
    </html>
  );
}
