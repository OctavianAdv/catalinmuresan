import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/auth";
import LoginForm from "@/components/admin/LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await currentAdmin()) redirect("/admin");
  return (
    <main className="login">
      <div className="card">
        <span className="pill"><span><i className="dot" />Admin</span></span>
        <h1>Autentificare</h1>
        <p>Panoul de administrare al portofoliului.</p>
        <LoginForm />
      </div>
    </main>
  );
}
