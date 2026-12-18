"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ListBullets, SquaresFour } from "@phosphor-icons/react/dist/ssr";

type View = "gallery" | "list";
const storageKey = "portfolio-project-view";

export function GalleryViews({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View>("gallery");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === "gallery" || saved === "list") setView(saved);
    } catch { /* The view still works in session. */ }
  }, []);

  function change(next: View) {
    setView(next);
    try {
      localStorage.setItem(storageKey, next);
    } catch { /* Storage is optional. */ }
  }

  return (
    <div className="project-gallery" data-view={view}>
      <div className="gallery-views" role="group" aria-label="Project view">
        <button type="button" aria-pressed={view === "gallery"} onClick={() => change("gallery")}><SquaresFour size={17} /> Gallery</button>
        <button type="button" aria-pressed={view === "list"} onClick={() => change("list")}><ListBullets size={17} /> List</button>
      </div>
      {children}
    </div>
  );
}
