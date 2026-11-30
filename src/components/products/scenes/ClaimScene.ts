import type { Outcome } from "./marks";


export type ClaimLine = { description: string; quantity: string; claimed: string; covered: string };

export type ClaimSceneData = {
  alt: string;
  title: string;
  reference: string;
  columns: { description: string; quantity: string; claimed: string; covered: string };
  groups: { kind: Outcome; label: string; total: string; lines: ClaimLine[] }[];
  /** Left out where the cover has no deductible, as on a warranty claim. */
  deductibleLabel?: string;
  deductible?: string;
  payoutLabel: string;
  payout: string;
};
