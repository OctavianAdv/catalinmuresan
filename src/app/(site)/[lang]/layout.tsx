import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Effects from "@/components/Effects";
import Notify from "@/components/Notify";
import { isLang, LANGS, profile } from "@/lib/i18n";
import "../../globals.css";

const sans = Geist({ subsets: ["latin", "latin-ext"], variable: "--f-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin", "latin-ext"], variable: "--f-mono", display: "swap" });

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const en = lang === "en";
  const desc = en
    ? "Software Engineer · DevOps · Linux & Security. Platforms and infrastructure for gaming, creators and education."
    : "Software Engineer · DevOps · Linux & Security. Platforme și infrastructură pentru gaming, creatori și educație.";
  return {
    metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
    title: { default: `${profile.fullName} — Software Engineer · DevOps`, template: `%s — ${profile.name}` },
    description: desc,
    alternates: { languages: { ro: "/ro", en: "/en" } },
    openGraph: { title: profile.fullName, description: desc, type: "profile", locale: en ? "en_US" : "ro_RO", images: ["/projects/bgw/desktop.jpg"] },
  };
}

export const viewport: Viewport = { themeColor: "#0c0c0d", colorScheme: "dark" };

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={`${sans.variable} ${mono.variable}`}>
      <body>
        <div className="rails" aria-hidden="true" />
        <Header lang={lang} />
        <div className="site">{children}</div>
        <Notify lang={lang} />
        <Effects />
      </body>
    </html>
  );
}
