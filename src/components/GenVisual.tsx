import type { Project } from "@/lib/projects";

/** Copertă tipografică pentru proiectele fără capturi de ecran. */
export default function GenVisual({ p }: { p: Project }) {
  return (
    <div className="gen" aria-hidden="true">
      <span className="gen-cat">{p.category}</span>
      <span className="gen-big">{p.title}</span>
    </div>
  );
}
