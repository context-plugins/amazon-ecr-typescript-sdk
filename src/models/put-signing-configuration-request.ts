import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signingConfigurationSchema, type SigningConfiguration } from "./signing-configuration.js";

export type PutSigningConfigurationRequest = {
  signingConfiguration: SigningConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putSigningConfigurationRequestSchema: Schema<PutSigningConfigurationRequest> =
  s.object<PutSigningConfigurationRequest>(
    {
      signingConfiguration: signingConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
