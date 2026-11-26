import type { Project } from "@/lib/projects";

/** Fundal generat pentru proiectele fără capturi de ecran. */
export default function GenVisual({ p }: { p: Project }) {
  const repo = p.repo ? p.repo.replace(/^https?:\/\//, "") : `${p.slug}.git`;
  return (
    <div className="gen" aria-hidden="true">
      <div className="gen-term">
        <i />
        <div><em>$</em> git clone {repo}</div>
        <div><em>$</em> cd {p.slug} &amp;&amp; npm run build</div>
        <div style={{ color: "#6d6d76" }}>✓ {p.stack.slice(0, 3).join(" · ")}</div>
        <div style={{ color: "#6d6d76" }}>✓ {p.highlights[0]}</div>
        <div><em>✓ live</em></div>
      </div>
      <div className="gen-big">{p.title}</div>
    </div>
  );
}
