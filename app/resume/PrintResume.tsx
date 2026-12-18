"use client";

import { useEffect, useState } from "react";
import { Printer } from "@phosphor-icons/react/dist/ssr";

export function PrintResume() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  if (!ready) return null;
  return <button type="button" onClick={() => window.print()} className="btn btn-ghost"><Printer size={17} /> Print / Save PDF</button>;
}
