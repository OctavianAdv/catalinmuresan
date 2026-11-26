import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../../globals.css";

const geist = Geist({ subsets: ["latin", "latin-ext"], variable: "--f-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin", "latin-ext"], variable: "--f-mono", display: "swap" });

export const metadata: Metadata = { title: "Admin — Mureșan Cătălin", robots: { index: false, follow: false } };

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${geist.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
