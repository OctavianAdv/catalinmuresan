"use client";

import { useEffect, useState } from "react";

export default function Clock({ tz }: { tz: string }) {
  const [t, setT] = useState("--:--");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("ro-RO", { hour: "2-digit", minute: "2-digit", timeZone: tz });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, [tz]);
  return <strong suppressHydrationWarning>{t}</strong>;
}
