"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "@phosphor-icons/react/dist/ssr";

export function CopyEmail({ email }: { email: string }) {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number>(undefined);

  useEffect(() => {
    setEnabled(Boolean(navigator.clipboard));
    return () => window.clearTimeout(timer.current);
  }, []);

  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    timer.current = window.setTimeout(() => setState("idle"), 2400);
  }

  if (!enabled) return null;

  return (
    <div className="copy-email">
      <button type="button" className="icon-button" onClick={copy} aria-label="Copy email address" title="Copy email address">
        {state === "copied" ? <Check size={19} /> : <Copy size={19} />}
      </button>
      <span className="copy-feedback" role="status">
        {state === "copied" ? "Email copied" : state === "failed" ? "Copy unavailable. Select the address." : ""}
      </span>
    </div>
  );
}
