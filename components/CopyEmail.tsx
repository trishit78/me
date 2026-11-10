"use client";

import { useState } from "react";
import { Check as CheckIcon, Copy as CopyIcon } from "@phosphor-icons/react/dist/ssr";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2000);
  };

  return (
    <button type="button" onClick={copy} className="btn btn-ghost" aria-live="polite">
      {state === "copied" ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
      {state === "copied" ? "Copied to clipboard" : state === "failed" ? "Copy failed, select it instead" : email}
    </button>
  );
}
