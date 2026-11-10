"use client";

import { useEffect, useRef } from "react";

/** Words brighten in reading order as they cross a line 62% down the viewport. */
export function TaglineReveal({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const words = Array.from(root.querySelectorAll<HTMLSpanElement>(".tagline-word"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => (w.dataset.on = "true"));
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const trigger = window.innerHeight * 0.62;
      for (const w of words) {
        const on = w.getBoundingClientRect().top < trigger;
        if ((w.dataset.on === "true") !== on) w.dataset.on = String(on);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Only listen while the paragraph is near the viewport.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.addEventListener("scroll", onScroll, { passive: true });
          update();
        } else {
          window.removeEventListener("scroll", onScroll);
          update();
        }
      },
      { rootMargin: "50% 0px 50% 0px" }
    );
    io.observe(root);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <p ref={ref} className="heading-2 text-4xl sm:text-5xl md:text-6xl">
      {lines.map((line, li) => (
        <span key={li} className="block [text-wrap:balance]">
          {line.split(" ").map((word, wi) => (
            <span key={wi} className="tagline-word">
              {word}{" "}
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}
