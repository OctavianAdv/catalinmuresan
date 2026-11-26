"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import type { Project } from "@/data/site";
import { GenVisual } from "./Visual";

const ARROW = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
);

/** Listă editorială de proiecte, cu previzualizare care urmărește cursorul. */
export default function WorkIndex({ items, start }: { items: Project[]; start: number }) {
  const peek = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState<Project | null>(null);

  const move = (e: React.PointerEvent) => {
    if (peek.current) peek.current.style.translate = `${e.clientX + 190}px ${e.clientY}px`;
  };

  return (
    <>
      <ul className="idx" onPointerMove={move} onPointerLeave={() => setCur(null)}>
        {items.map((p, i) => (
          <li key={p.slug} className="rv" style={{ "--d": `${i * 0.04}s` } as CSSProperties}>
            <Link href={`/proiecte/${p.slug}/`} style={{ "--hue": p.hue } as CSSProperties} onPointerEnter={() => setCur(p)}>
              <span className="idx-n">{String(start + i).padStart(2, "0")}</span>
              <span className="idx-t">{p.title}</span>
              <span className="idx-c">{p.category}</span>
              <span className="idx-p">{p.period}</span>
              <span className="idx-a">{ARROW}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div ref={peek} className={`peek${cur ? " show" : ""}`} aria-hidden="true">
        {cur && (cur.shots ? <img src={`/projects/${cur.shots}/desktop.jpg`} alt="" /> : <GenVisual p={cur} />)}
      </div>
    </>
  );
}
