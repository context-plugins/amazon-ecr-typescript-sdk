import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scan frequency for the repository. */
export const ScanFrequency = {
  ScanOnPush: "SCAN_ON_PUSH",
  ContinuousScan: "CONTINUOUS_SCAN",
  Manual: "MANUAL",
} as const;
export type ScanFrequency = (typeof ScanFrequency)[keyof typeof ScanFrequency] | (string & {});

export const scanFrequencySchema: EnumSchema<ScanFrequency> = s.enumOf<ScanFrequency>(ScanFrequency);
