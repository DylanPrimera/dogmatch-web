"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Stage = "static" | "waiting" | "on";

export function ConsentDemo({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Stage>("static");

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        timer = setTimeout(() => setStage("on"), 250);
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    setStage("waiting");
    observer.observe(element);
    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={ref} data-stage={stage} className="consent-demo mt-5 rounded-2xl bg-paper p-4 shadow-[0_10px_30px_-18px_rgba(43,26,31,.35)]">
      {children}
    </div>
  );
}
