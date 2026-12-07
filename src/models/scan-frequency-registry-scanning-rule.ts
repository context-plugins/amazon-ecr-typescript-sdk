import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The frequency that scans are performed at for a private registry. When the ENHANCED scan type is
 * specified, the supported scan frequencies are CONTINUOUS_SCAN and SCAN_ON_PUSH. When the BASIC
 * scan type is specified, the SCAN_ON_PUSH scan frequency is supported. If scan on push is not
 * specified, then the MANUAL scan frequency is set by default.
 */
export const ScanFrequencyRegistryScanningRule = {
  ScanOnPush: "SCAN_ON_PUSH",
  ContinuousScan: "CONTINUOUS_SCAN",
  Manual: "MANUAL",
} as const;
export type ScanFrequencyRegistryScanningRule =
  | (typeof ScanFrequencyRegistryScanningRule)[keyof typeof ScanFrequencyRegistryScanningRule]
  | (string & {});

export const scanFrequencyRegistryScanningRuleSchema: EnumSchema<ScanFrequencyRegistryScanningRule> =
  s.enumOf<ScanFrequencyRegistryScanningRule>(ScanFrequencyRegistryScanningRule);
