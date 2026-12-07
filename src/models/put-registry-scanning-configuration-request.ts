import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { registryScanningRuleSchema, type RegistryScanningRule } from "./registry-scanning-rule.js";
import {
  scanTypePutRegistryScanningConfigurationRequestSchema,
  type ScanTypePutRegistryScanningConfigurationRequest,
} from "./scan-type-put-registry-scanning-configuration-request.js";

export type PutRegistryScanningConfigurationRequest = {
  /**
   * The scanning type to set for the registry. When a registry scanning configuration is not
   * defined, by default the BASIC scan type is used. When basic scanning is used, you may specify
   * filters to determine which individual repositories, or all repositories, are scanned when new
   * images are pushed to those repositories. Alternatively, you can do manual scans of images with
   * basic scanning. When the ENHANCED scan type is set, Amazon Inspector provides automated
   * vulnerability scanning. You may choose between continuous scanning or scan on push and you may
   * specify filters to determine which individual
   */
  scanType?: ScanTypePutRegistryScanningConfigurationRequest;
  /**
   * The scanning rules to use for the registry. A scanning rule is used to determine which
   * repository filters are used and at what frequency scanning will occur.
   */
  rules?: RegistryScanningRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRegistryScanningConfigurationRequestSchema: Schema<PutRegistryScanningConfigurationRequest> =
  s.object<PutRegistryScanningConfigurationRequest>(
    {
      scanType: s.optional(s.lazy(() => scanTypePutRegistryScanningConfigurationRequestSchema)),
      rules: s.optional(s.array(s.lazy(() => registryScanningRuleSchema))),
    },
    { additionalProperties: s.json() },
  );
