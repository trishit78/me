"use client";

import { Printer } from "@phosphor-icons/react/dist/ssr";

export function PrintResume() {
  return <button className="button button-subtle" type="button" onClick={() => window.print()}><Printer size={17} /> Print / Save PDF</button>;
}
