"use client";

import { useActionState } from "react";
import { login } from "@/actions/admin";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action} className="fld" style={{ gap: 14 }}>
      <div className="fld"><label htmlFor="u">Utilizator</label><input id="u" name="user" type="text" required autoComplete="username" defaultValue={state.user} key={state.user} /></div>
      <div className="fld"><label htmlFor="p">Parolă</label><input id="p" name="pass" type="password" required autoComplete="current-password" /></div>
      {state.error && <p className="note err">{state.error}</p>}
      <button className="btn btn-accent" disabled={pending}>{pending ? "Se verifică…" : "Intră"}</button>
    </form>
  );
}
