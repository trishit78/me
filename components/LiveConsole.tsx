"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowClockwise, BracketsCurly, Cube, ListBullets, TerminalWindow, Trophy } from "@phosphor-icons/react/dist/ssr";
import type { FlowStep } from "@/data/content";
import { useTrace } from "./useTrace";

const nodes = [
  { x: 25, y: 21, Icon: TerminalWindow },
  { x: 75, y: 21, Icon: ListBullets },
  { x: 75, y: 50, Icon: BracketsCurly },
  { x: 25, y: 50, Icon: Cube },
  { x: 50, y: 79, Icon: Trophy },
];

const paths = [
  { line: "M140 69.3H420", arrow: "m276 65 5 4.3-5 4.3" },
  { line: "M420 69.3V165", arrow: "m416 113 4 5 4-5" },
  { line: "M420 165H140", arrow: "m284 161-5 4 5 4" },
  { line: "M140 165V246Q140 260.7 155 260.7H280", arrow: "m178 256.7 5 4-5 4" },
];

export function LiveConsole({ flow }: { flow: FlowStep[] }) {
  const [selected, setSelected] = useState<number>();
  const [activeStep, setActiveStep] = useState(0);
  const { ref, available, run, replay } = useTrace();
  const currentIndex = selected ?? activeStep;
  const current = flow[currentIndex];

  function trackPointer(event: PointerEvent<HTMLDivElement>) {
    if (!available || event.pointerType !== "mouse") return;
    const board = event.currentTarget;
    const bounds = board.getBoundingClientRect();
    board.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    board.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <figure className="trace hero-trace" ref={ref} aria-labelledby="hero-trace-title" data-inspecting={selected !== undefined}>
      <div className="trace-heading">
        <figcaption id="hero-trace-title"><span className="trace-dot" /> AlgoQuest <span className="trace-heading-divider">/</span> Submission trace</figcaption>
        {available && (
          <button type="button" className="icon-button replay" aria-label="Replay submission trace" title="Replay trace" onClick={() => { setSelected(undefined); setActiveStep(0); replay(); }}>
            <ArrowClockwise size={16} />
          </button>
        )}
      </div>
      <div className="hero-trace-board" onPointerMove={trackPointer}>
        <svg aria-hidden="true" className="hero-wires" viewBox="0 0 560 330" preserveAspectRatio="none">
          <rect x="16" y="15" width="528" height="300" rx="8" className="wire-frame" />
          <path d="M16 35V15h20m488 0h20v20M16 295v20h20m488 0h20v-20" className="wire-brackets" />
          {paths.map(({ line, arrow }, index) => (
            <g key={line}>
              <path d={line} className="trace-wire" />
              <path d={arrow} className="trace-arrow" />
              <path key={run} d={line} pathLength="1" className="trace-packet" style={{ "--step": index } as CSSProperties} />
            </g>
          ))}
        </svg>
        <ol className="hero-nodes" key={run}>
          {nodes.map(({ x, y, Icon }, index) => (
            <li key={flow[index].label} style={{ "--x": `${x}%`, "--y": `${y}%`, "--step": index } as CSSProperties}>
              <button
                type="button"
                className="hero-node trace-node"
                aria-pressed={selected === index}
                aria-describedby={selected === index ? "hero-trace-detail" : undefined}
                onClick={() => setSelected(index)}
                onAnimationStart={() => { if (available) setActiveStep(index); }}
              >
                <Icon size={18} aria-hidden />
                <span>{flow[index].label}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="hero-trace-detail" id="hero-trace-detail" aria-live={selected === undefined ? "off" : "polite"}>
        <span className="trace-index">{String(currentIndex + 1).padStart(2, "0")} <span>/ {String(nodes.length).padStart(2, "0")}</span></span>
        <p><strong>{current.note}</strong><span>{current.detail}</span></p>
      </div>
    </figure>
  );
}
