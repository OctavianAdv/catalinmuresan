"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { copy, profile, type Lang } from "@/lib/i18n";
import { Arrow } from "./icons";

export default function Header({ lang }: { lang: Lang }) {
  const path = usePathname() || `/${lang}`;
  const [on, setOn] = useState(false);
  const swap = (l: Lang) => path.replace(/^\/(ro|en)(?=\/|$)/, `/${l}`);
  const home = `/${lang}`;

  useEffect(() => {
    const f = () => setOn(scrollY > 20);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  return (
    <header className={`hdr${on ? " on" : ""}`}>
      <div className="wrap hdr-in">
        <NextLink href={home} className="brand" aria-label={profile.fullName}>
          <span className="brand-av">{profile.photo ? <img src={profile.photo} alt="" /> : profile.initials}</span>
          <span className="brand-nm"><span>{profile.name}</span><span>software · devops</span></span>
        </NextLink>
        <nav className="nav" aria-label="Secțiuni">
          {copy.nav.map(([id, label], i) => (
            <NextLink key={id} href={`${home}#${id}`}><i>0{i + 1}</i>{label[lang]}</NextLink>
          ))}
        </nav>
        <div className="hdr-r">
          <div className="lang" role="group" aria-label="Limba / Language">
            {(["ro", "en"] as const).map((l) => (
              <NextLink key={l} href={swap(l)} hrefLang={l} className={l === lang ? "on" : ""}>{l.toUpperCase()}</NextLink>
            ))}
          </div>
          <a className="btn btn-accent btn-sm" href={`${home}#contact`}>{copy.contactBtn[lang]} <Arrow s={14} /></a>
        </div>
      </div>
    </header>
  );
}
