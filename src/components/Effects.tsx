"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Apariție la scroll (.rv), linii care se desenează (.hr) și cifre care numără ([data-count]). */
export default function Effects() {
  const path = usePathname();
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = (el: HTMLElement) => {
      const to = Number(el.dataset.count);
      if (reduced || !to) return;
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min((t - t0) / 1400, 1);
        el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        el.classList.add("in");
        el.querySelectorAll<HTMLElement>("[data-count]").forEach(count);
        io.unobserve(el);
      }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".rv:not(.in), .hr:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
