import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scanFrequencyRegistryScanningRuleSchema,
  type ScanFrequencyRegistryScanningRule,
} from "./scan-frequency-registry-scanning-rule.js";
import {
  scanningRepositoryFilterSchema,
  type ScanningRepositoryFilter,
} from "./scanning-repository-filter.js";

export type RegistryScanningRule = {
  /**
   * The frequency that scans are performed at for a private registry. When the ENHANCED scan type
   * is specified, the supported scan frequencies are CONTINUOUS_SCAN and SCAN_ON_PUSH. When the
   * BASIC scan type is specified, the SCAN_ON_PUSH scan frequency is supported. If scan on push is
   * not specified, then the MANUAL scan frequency is set by default.
   */
  scanFrequency: ScanFrequencyRegistryScanningRule;
  /** The repository filters associated with the scanning configuration for a private registry. */
  repositoryFilters: ScanningRepositoryFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registryScanningRuleSchema: Schema<RegistryScanningRule> = s.object<RegistryScanningRule>(
  {
    scanFrequency: scanFrequencyRegistryScanningRuleSchema,
    repositoryFilters: s.array(s.lazy(() => scanningRepositoryFilterSchema)),
  },
  { additionalProperties: s.json() },
);
