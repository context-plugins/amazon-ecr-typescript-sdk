import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  registryScanningConfigurationSchema,
  type RegistryScanningConfiguration,
} from "./registry-scanning-configuration.js";

export type GetRegistryScanningConfigurationResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  scanningConfiguration?: RegistryScanningConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRegistryScanningConfigurationResponseSchema: Schema<GetRegistryScanningConfigurationResponse> =
  s.object<GetRegistryScanningConfigurationResponse>(
    {
      registryId: s.optional(s.string()),
      scanningConfiguration: s.optional(s.lazy(() => registryScanningConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
