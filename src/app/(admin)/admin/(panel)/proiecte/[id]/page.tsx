import NextLink from "next/link";
import { notFound } from "next/navigation";
import { hasDb } from "@/lib/db";
import { getRowById, type ProjectRow } from "@/lib/projects";
import ProjectForm from "@/components/admin/ProjectForm";

export default async function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!hasDb()) return <p className="empty">Editarea are nevoie de baza de date MySQL.</p>;
  let row: ProjectRow | undefined;
  if (id !== "nou") {
    row = await getRowById(Number(id));
    if (!row) notFound();
  }
  return (
    <>
      <div className="adm-hd">
        <div>
          <h1>{row ? row.title_ro : "Proiect nou"}</h1>
          <p>{row ? `/${row.slug}` : "Completează cel puțin slug-ul și titlul în română."}</p>
        </div>
        <NextLink className="btn btn-ghost btn-sm" href="/admin">← Înapoi</NextLink>
      </div>
      <ProjectForm row={row} />
    </>
  );
}
