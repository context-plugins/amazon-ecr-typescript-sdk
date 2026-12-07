import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signingConfigurationSchema, type SigningConfiguration } from "./signing-configuration.js";

export type PutSigningConfigurationResponse = {
  signingConfiguration?: SigningConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putSigningConfigurationResponseSchema: Schema<PutSigningConfigurationResponse> =
  s.object<PutSigningConfigurationResponse>(
    {
      signingConfiguration: s.optional(s.lazy(() => signingConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
