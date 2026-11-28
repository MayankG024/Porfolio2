// Steps shown in SEQ // HOW_I_BUILD. Draft copy — edit freely. Each step has a matching line drawing in ProcessSection (by order).

export interface ProcessStep {
  code: string;
  title: string;
  body: string;
}

export const processSteps: ProcessStep[] = [
  {
    code: "01",
    title: "DECODE",
    body: "Strip the problem to first principles. Who is it for, what actually hurts, and what would make it measurably better.",
  },
  {
    code: "02",
    title: "ARCHITECT",
    body: "Pick the simplest system that survives real load: data model first, then boundaries, then the interface.",
  },
  {
    code: "03",
    title: "BUILD",
    body: "Ship in thin vertical slices. Typed, tested where it matters, and fast on a mid-range phone, not just my laptop.",
  },
  {
    code: "04",
    title: "SHIP_&_ITERATE",
    body: "Deploy early, instrument everything, and let real usage, not opinion, decide the next iteration.",
  },
];
