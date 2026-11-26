"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";

export default function AdminNav({ unread }: { unread: number }) {
  const p = usePathname();
  return (
    <>
      <NextLink href="/admin" className={p === "/admin" || p.startsWith("/admin/proiecte") ? "on" : ""}>Proiecte</NextLink>
      <NextLink href="/admin/mesaje" className={p.startsWith("/admin/mesaje") ? "on" : ""}>
        Mesaje {unread > 0 && <span className="cnt">{unread}</span>}
      </NextLink>
    </>
  );
}
