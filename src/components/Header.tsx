"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { profile } from "@/data/site";
import Clock from "./Clock";

const LINKS = [
  ["lucrari", "Lucrări"],
  ["experienta", "Experiență"],
  ["premii", "Premii"],
  ["stack", "Stack"],
  ["contact", "Contact"],
] as const;

export default function Header() {
  const path = usePathname();
  const home = path === "/";
  const [on, setOn] = useState(false);
  const [act, setAct] = useState("");

  useEffect(() => {
    const onScroll = () => setOn(scrollY > 20);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!home) return setAct("");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setAct(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const top = document.getElementById("top");
    const ioTop = new IntersectionObserver(([e]) => e.isIntersecting && setAct(""), { threshold: 0.35 });
    if (top) ioTop.observe(top);
    return () => { io.disconnect(); ioTop.disconnect(); };
  }, [home]);

  return (
    <header className={`hdr${on ? " on" : ""}`}>
      <div className="wrap hdr-in">
        <Link href="/" className="logo" aria-label="Acasă">
          <span className="logo-mark">{profile.initials}</span>
          <span>{profile.name}<small>software · devops · security</small></span>
        </Link>
        <nav className="nav" aria-label="Secțiuni">
          {LINKS.map(([id, label], i) => (
            <Link key={id} href={`/#${id}`} className={act === id ? "act" : ""}>
              <span>0{i + 1}</span>{label}
            </Link>
          ))}
        </nav>
        <div className="hdr-cta">
          <span className="hdr-clock"><i className="pulse" />{profile.location} · <Clock /></span>
          <a className="btn btn-hot btn-sm" href={`mailto:${profile.email}`}>Hai să vorbim</a>
        </div>
      </div>
    </header>
  );
}
