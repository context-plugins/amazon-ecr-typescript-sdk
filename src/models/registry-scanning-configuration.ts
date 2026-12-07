import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { registryScanningRuleSchema, type RegistryScanningRule } from "./registry-scanning-rule.js";
import { scanTypeSchema, type ScanType } from "./scan-type.js";

export type RegistryScanningConfiguration = {
  /** The type of scanning configured for the registry. */
  scanType?: ScanType;
  /** The scanning rules associated with the registry. */
  rules?: RegistryScanningRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registryScanningConfigurationSchema: Schema<RegistryScanningConfiguration> =
  s.object<RegistryScanningConfiguration>(
    {
      scanType: s.optional(s.lazy(() => scanTypeSchema)),
      rules: s.optional(s.array(s.lazy(() => registryScanningRuleSchema))),
    },
    { additionalProperties: s.json() },
  );
