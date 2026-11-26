"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/site";

export default function Clock() {
  const [t, setT] = useState("--:--");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("ro-RO", { hour: "2-digit", minute: "2-digit", timeZone: profile.timezone });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return <time suppressHydrationWarning>{t}</time>;
}
