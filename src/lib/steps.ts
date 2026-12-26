import type { RegionKey } from "./regions";
import { SERVICE_DETAILS } from "./services";

/** Same order as howSteps() */
export const STEP_SLUGS = ["you-send", "we-prepare", "we-check", "you-sign-off"] as const;

export type StepSlug = (typeof STEP_SLUGS)[number];

interface StepPage {
  background: string;
  dark: boolean;
  /** heading over the list of services */
  heading: string;
  note: string;
  /** questions from the FAQ that belong to this step */
  questions: number[];
}

export const STEP_PAGES: StepPage[] = [
  {
    background: "#cde1fb",
    dark: false,
    heading: "What to send for each service",
    note: "We sign an NDA before we see any of your data.",
    questions: [1, 3, 6],
  },
  {
    background: "#18295c",
    dark: true,
    heading: "What we do for each service",
    note: "The work stays in your own software, so you keep your own books.",
    questions: [0, 4, 5],
  },
  {
    background: "#c41520",
    dark: true,
    heading: "The checks in each service",
    note: "Anything we can't settle comes to you as a list of queries.",
    questions: [0, 3],
  },
  {
    background: "#ffe1a6",
    dark: false,
    heading: "What reaches you for approval",
    note: "Nothing is filed until you approve it.",
    questions: [2, 6],
  },
];

/** Which lines of a service's work list are checks */
const CHECKS: Record<RegionKey, number[][]> = {
  uk: [[1, 2, 3], [1, 3], [1, 3], [0, 1, 2, 3], [2, 3], [2, 3], [2, 3]],
  us: [[1, 2, 3], [1, 3], [1, 2, 3], [0, 1, 3], [3], [2, 3], [2, 3]],
};

/** One list per service, in the order of REGION_DATA[region].services */
export function stepLists(region: RegionKey, step: number): string[][] {
  return SERVICE_DETAILS[region].map((d, i) => {
    if (step === 0) return d.send;
    if (step === 1) return d.work;
    if (step === 2) return CHECKS[region][i].map((n) => d.work[n]);
    return d.receive;
  });
}
