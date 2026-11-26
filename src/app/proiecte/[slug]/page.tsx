import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { getProject, projects } from "@/data/site";
import { BrowserShot, PhoneShot, shot } from "@/components/Visual";
import Footer from "@/components/Footer";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    openGraph: { title: p.title, description: p.summary, images: p.shots ? [`/projects/${p.shots}/desktop.jpg`] : undefined },
  };
}

const ARROW = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
);

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];
  if (!p) notFound();
  const next = projects[(i + 1) % projects.length];
  const extra = [shot(p, "2"), shot(p, "3")].filter(Boolean) as string[];

  return (
    <div style={{ "--hue": p.hue } as CSSProperties}>
      <section className="ph">
        <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
        <div className="wrap">
          <Link className="back" href="/#lucrari">← toate proiectele</Link>
          <div className="ph-grid">
            <div className="rv">
              <p className="case-no" style={{ color: p.hue }}>{String(i + 1).padStart(2, "0")} <span>/ {p.category}</span></p>
              <h1 style={{ marginTop: 18 }}>{p.title}</h1>
              <p className="ph-sum">{p.summary}</p>
            </div>
            <ul className="meta rv" style={{ "--d": ".1s" } as CSSProperties}>
              <li><span>Rol</span><span>{p.role}</span></li>
              <li><span>Perioadă</span><span>{p.period}</span></li>
              <li><span>Tip</span><span>{p.category}</span></li>
              {p.link && <li><span>Live</span><a href={p.link.url} target="_blank" rel="noopener">{p.link.label} ↗</a></li>}
              {p.repo && <li><span>Cod</span><a href={p.repo.url} target="_blank" rel="noopener">GitHub ↗</a></li>}
            </ul>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="ph-vis rv">
          <BrowserShot p={p} src={shot(p, "desktop")} priority />
          {shot(p, "m") && <PhoneShot src={shot(p, "m")!} alt={`${p.title} pe telefon`} />}
        </div>

        <div className="p-body">
          <div className="rv">
            <h2>Pe scurt</h2>
            <ul className="checks">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            <div className="chips">{p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
          </div>
          <div className="p-desc rv" style={{ "--d": ".1s" } as CSSProperties}>
            {p.description.map((d) => <p key={d}>{d}</p>)}
          </div>
        </div>

        {extra.length > 0 && (
          <div className="gallery">
            {extra.map((src) => <div className="rv" key={src}><BrowserShot p={p} src={src} /></div>)}
          </div>
        )}

        <Link className="next rv" href={`/proiecte/${next.slug}/`} style={{ "--hue": next.hue } as CSSProperties}>
          <div><span>Următorul proiect</span><strong>{next.title}</strong></div>
          <span className="idx-a">{ARROW}</span>
        </Link>
      </div>
      <Footer />
    </div>
  );
}
