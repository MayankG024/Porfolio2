import { animate, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { processSteps } from "@/data/process";
import { useMediaQuery } from "@/lib/useMediaQuery";
import SectionLabel from "./SectionLabel";

const BEAM_SECONDS = 3.6;
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/* ── Line drawings: `pd-draw` strokes trace in, `pd-fade` fades in, loops run once the stage is live ── */

// Decode: a tangled problem passes through a lens and leaves as one clean line.
function DecodeArt() {
  return (
    <>
      <path className="pd-draw" pathLength={1} style={d(0)} d="M14 70 C28 30 42 104 54 56 S74 26 68 80 S92 100 98 60 S84 36 104 48 S112 62 118 60" />
      <circle className="pd-draw pd-bold" pathLength={1} style={d(450)} cx="150" cy="60" r="30" />
      <circle className="pd-fade pd-spin" style={{ ...d(900), transformOrigin: "150px 60px" }} cx="150" cy="60" r="39" strokeDasharray="2 7" />
      <path className="pd-draw" pathLength={1} style={d(800)} d="M150 22 V32 M150 88 V98 M112 60 H120 M180 60 H188" />
      <path className="pd-draw pd-bold" pathLength={1} style={d(1000)} d="M118 60 H226" />
      <rect className="pd-fade pd-solid" style={d(1500)} x="222" y="56" width="8" height="8" />
      <circle className="pd-fade pd-scan pd-solid" style={d(1300)} cx="150" cy="60" r="2.5" />
    </>
  );
}

// Architect: data model first, then boundaries, then the interface, wired bottom-up.
function ArchitectArt() {
  const wires = ["M120 86 V78 H75 V70", "M120 86 V78 H165 V70", "M75 48 V41 H120 V34", "M165 48 V41 H120"];
  return (
    <>
      <rect className="pd-draw pd-bold" pathLength={1} style={d(0)} x="70" y="86" width="100" height="22" />
      <text className="pd-fade pd-label" style={d(500)} x="120" y="100">data</text>
      {wires.slice(0, 2).map((w) => <path key={w} className="pd-draw" pathLength={1} style={d(450)} d={w} />)}
      <rect className="pd-draw" pathLength={1} style={d(650)} x="40" y="48" width="70" height="22" />
      <rect className="pd-draw" pathLength={1} style={d(750)} x="130" y="48" width="70" height="22" />
      <text className="pd-fade pd-label" style={d(1000)} x="75" y="62">api</text>
      <text className="pd-fade pd-label" style={d(1050)} x="165" y="62">auth</text>
      {wires.slice(2).map((w) => <path key={w} className="pd-draw" pathLength={1} style={d(1050)} d={w} />)}
      <rect className="pd-draw" pathLength={1} style={d(1250)} x="70" y="12" width="100" height="22" />
      <text className="pd-fade pd-label" style={d(1500)} x="120" y="26">ui</text>
      {wires.map((w) => <path key={`f${w}`} className="pd-fade pd-flow pd-bold" style={d(1600)} d={w} />)}
    </>
  );
}

// Build: thin vertical slices rise one at a time under a performance budget; ticks mark the tested ones.
function BuildArt() {
  const bars = [30, 44, 38, 56, 50, 64];
  return (
    <>
      <path className="pd-draw" pathLength={1} style={d(0)} d="M24 104 H216" />
      <path className="pd-fade" style={d(300)} d="M24 34 H216" strokeDasharray="3 5" />
      <text className="pd-fade pd-label" style={{ ...d(400), textAnchor: "start" }} x="24" y="28">budget</text>
      {bars.map((h, i) => (
        <rect
          key={i}
          className="pd-rise"
          style={{ ...d(250 + i * 170), transformOrigin: `0px 104px` }}
          x={44 + i * 28}
          y={104 - h}
          width="14"
          height={h}
        />
      ))}
      {[0, 2, 3, 5].map((i) => (
        <path key={i} className="pd-draw pd-bold" pathLength={1} style={d(500 + i * 170)} d={`M${46 + i * 28} ${96 - bars[i] - 2} l4 4 l7 -8`} />
      ))}
      <rect className="pd-fade pd-blink pd-solid" style={d(1400)} x="212" y="92" width="5" height="10" />
    </>
  );
}

// Ship & iterate: a deploy loop keeps orbiting while each version climbs a little higher.
function ShipArt() {
  const pts: [number, number][] = [[124, 92], [150, 80], [172, 84], [196, 58], [222, 36]];
  return (
    <>
      <circle className="pd-draw" pathLength={1} style={d(0)} cx="64" cy="60" r="32" />
      <path className="pd-draw pd-bold" pathLength={1} style={d(500)} d="M58 22 L64 28 L58 34" />
      <g className="pd-fade pd-spin pd-orbit" style={{ ...d(700), transformOrigin: "64px 60px" }}>
        <circle className="pd-solid" cx="64" cy="28" r="3.5" />
      </g>
      <path className="pd-draw" pathLength={1} style={d(500)} d="M96 60 H112" strokeDasharray="2 3" />
      <path className="pd-draw pd-bold" pathLength={1} style={d(700)} d={`M${pts.map((p) => p.join(" ")).join(" L")}`} />
      {pts.map(([x, y], i) => (
        <rect key={i} className="pd-fade pd-solid" style={d(800 + i * 140)} x={x - 2.5} y={y - 2.5} width="5" height="5" />
      ))}
      {pts.slice(1).map(([x, y], i) => (
        <text key={i} className="pd-fade pd-label" style={d(900 + i * 140)} x={x} y={y + 16}>v{i + 1}</text>
      ))}
    </>
  );
}

const ART = [DecodeArt, ArchitectArt, BuildArt, ShipArt];

function StepCard({ step, index, on, cardRef }: { step: (typeof processSteps)[number]; index: number; on: boolean; cardRef?: React.Ref<HTMLLIElement> }) {
  const Art = ART[index];
  return (
    <li ref={cardRef} data-on={on} className="pd-card terminal-border card-hover relative flex flex-col">
      {/* fuse: the beam's charge crossing the card's top edge */}
      <span className="pd-fuse" aria-hidden="true" />
      <div className="flex items-center justify-between px-6 pt-6 mb-5">
        <span className="text-[10px] font-mono tracking-[0.3em] tabular-nums" style={{ color: "var(--theme-text-label)" }}>
          STEP_{step.code}
        </span>
        <span className="pd-status flex items-center gap-1.5 text-[9px] font-mono tracking-[0.25em]">
          <span className="pd-status__dot" />
          {on ? "LIVE" : "STANDBY"}
        </span>
      </div>

      <div className="pd-stage mx-6 mb-6" aria-hidden="true">
        <svg viewBox="0 0 240 120" className="w-full h-auto block" fill="none" strokeWidth="1.75" strokeLinecap="square">
          <Art />
        </svg>
      </div>

      <div className="px-6 pb-6">
        <h3 className="pd-title font-mono font-bold tracking-[0.08em] mb-3" style={{ fontSize: "clamp(0.95rem, 1.6vw, 1.1rem)" }}>
          {step.title}
        </h3>
        <p className="font-mono leading-relaxed" style={{ color: "var(--theme-text-muted)", fontSize: "13px" }}>
          {step.body}
        </p>
      </div>
    </li>
  );
}

// Phones / tablets: each stage ignites as it scrolls in.
function SelfLitCard(props: { step: (typeof processSteps)[number]; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, margin: "-25% 0px" });
  return <StepCard {...props} on={seen} cardRef={ref} />;
}

export default function ProcessSection() {
  const wide = useMediaQuery("(min-width: 1024px)");
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const started = useInView(ref, { once: true, margin: "-20% 0px" });
  const onScreen = useInView(ref);

  // Desktop: one beam sweeps left → right and ignites each stage as its head passes the node.
  const progress = useMotionValue(0);
  const [active, setActive] = useState(-1);
  const head = useTransform(progress, (p) => `${p * 100}%`);
  useMotionValueEvent(progress, "change", (p) => setActive(Math.min(3, Math.floor(p * 3 + 0.02))));

  useEffect(() => {
    if (!started) return;
    if (reduce) {
      progress.set(1);
      return;
    }
    setActive(0);
    const c = animate(progress, 1, { duration: BEAM_SECONDS, ease: [0.45, 0, 0.25, 1] });
    return () => c.stop();
  }, [started, reduce, progress]);

  const done = active === 3;

  return (
    <section id="process" className="relative pt-10 pb-24 px-6 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <SectionLabel text="SEQ_01 // HOW_I_BUILD" />

        <div ref={ref} data-run={onScreen} className="pd-root">
          {wide && (
            <div className="relative h-8 mx-[12.5%] mb-2" aria-hidden="true">
              <div className="packet-track absolute left-0 right-0 top-2" />
              <motion.div className="pd-beam absolute left-0 top-2 h-px origin-left" style={{ width: head }} />
              {!done && started && <motion.span className="pd-beam__head absolute top-2" style={{ left: head }} />}
              {done && <div className="absolute left-0 right-0 top-2"><span className="packet-track__dot" /></div>}
              {processSteps.map((s, i) => (
                <span key={s.code} data-on={i <= active} className="pd-node" style={{ left: `${(i / 3) * 100}%` }}>
                  <span className="pd-node__drop" />
                </span>
              ))}
            </div>
          )}

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {processSteps.map((step, i) =>
              wide ? (
                <StepCard key={step.code} step={step} index={i} on={i <= active} />
              ) : (
                <SelfLitCard key={step.code} step={step} index={i} />
              ),
            )}
          </ol>
        </div>
      </div>
    </section>
  );
}
