"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, LinkSimple } from "@phosphor-icons/react/dist/ssr";

type Props = {
  label: string;
  text?: string;
  anchor?: string;
  codeId?: string;
  iconOnly?: boolean;
};

export function CopyButton({ label, text, anchor, codeId, iconOnly }: Props) {
  const [feedback, setFeedback] = useState<"copied" | "error">();
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    window.clearTimeout(timer.current);
    try {
      let value = text ?? window.location.href;
      if (anchor) {
        const url = new URL(window.location.href);
        url.hash = anchor;
        value = url.href;
      }
      if (codeId) value = document.getElementById(codeId)?.querySelector("code")?.textContent ?? "";
      await navigator.clipboard.writeText(value);
      setFeedback("copied");
    } catch {
      setFeedback("error");
    }
    timer.current = window.setTimeout(() => setFeedback(undefined), 2200);
  }

  const Icon = feedback === "copied" ? Check : anchor ? LinkSimple : Copy;
  return (
    <span className="copy-control">
      <button
        type="button"
        className={iconOnly ? "icon-button" : "button button-subtle"}
        aria-label={label}
        title={label}
        onClick={copy}
      >
        <Icon size={16} aria-hidden />
        {!iconOnly && (feedback === "copied" ? "Copied" : label)}
      </button>
      <span className={feedback === "error" ? "copy-error" : "sr-only"} role="status">
        {feedback === "copied" ? `${label.replace(/^Copy /, "")} copied` : feedback === "error" ? "Clipboard unavailable" : ""}
      </span>
    </span>
  );
}
