"use client";

import { useEffect, useRef, useState } from "react";

export function useTrace() {
  const ref = useRef<HTMLElement>(null);
  const [available, setAvailable] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const figure = ref.current;
    if (!figure || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setAvailable(!motion.matches);
    const observer = new IntersectionObserver(([entry]) => {
      figure.dataset.inView = String(entry.isIntersecting);
    });
    observer.observe(figure);
    motion.addEventListener("change", syncMotion);
    syncMotion();

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
    };
  }, []);

  return { ref, available, run, replay: () => setRun((value) => value + 1) };
}
