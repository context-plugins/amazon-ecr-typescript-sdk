import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  registryScanningConfigurationSchema,
  type RegistryScanningConfiguration,
} from "./registry-scanning-configuration.js";

export type PutRegistryScanningConfigurationResponse = {
  registryScanningConfiguration?: RegistryScanningConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRegistryScanningConfigurationResponseSchema: Schema<PutRegistryScanningConfigurationResponse> =
  s.object<PutRegistryScanningConfigurationResponse>(
    {
      registryScanningConfiguration: s.optional(s.lazy(() => registryScanningConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
