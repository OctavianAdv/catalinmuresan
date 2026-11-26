import type { CSSProperties } from "react";
import type { Project } from "@/data/site";

const host = (u?: string) => (u ? u.replace(/^https?:\/\//, "").replace(/\/$/, "") : "");

/** Vizual generat pentru proiectele fără capturi de ecran. */
export function GenVisual({ p }: { p: Project }) {
  return (
    <div className="gen" style={{ "--hue": p.hue } as CSSProperties} aria-hidden="true">
      <div className="gen-term">
        <div><b>$</b> git clone {p.repo ? host(p.repo.url) : `${p.slug}.git`}</div>
        <div><b>$</b> cd {p.slug} &amp;&amp; npm run build</div>
        <div>✓ {p.stack.slice(0, 3).join(" · ")}</div>
        <div>✓ {p.highlights[0]}</div>
        <div><em>● deployed</em></div>
      </div>
      <div className="gen-title">
        <small>{p.category}</small>
        {p.title}
      </div>
    </div>
  );
}

export function BrowserShot({ p, src, priority }: { p: Project; src?: string; priority?: boolean }) {
  const url = host(p.link?.url) || host(p.repo?.url) || `${p.slug} · repo privat`;
  return (
    <div className="browser">
      <div className="b-bar"><i /><i /><i /><span>{url}</span></div>
      <div className="b-view">
        {src ? <img src={src} alt={`${p.title} — captură de ecran`} loading={priority ? "eager" : "lazy"} /> : <GenVisual p={p} />}
      </div>
    </div>
  );
}

export function PhoneShot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="phone">
      <div><img src={src} alt={alt} loading="lazy" /></div>
    </div>
  );
}

export const shot = (p: Project, name: "desktop" | "2" | "3" | "m") => (p.shots ? `/projects/${p.shots}/${name}.jpg` : undefined);
