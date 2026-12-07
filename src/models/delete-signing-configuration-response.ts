import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signingConfigurationSchema, type SigningConfiguration } from "./signing-configuration.js";

export type DeleteSigningConfigurationResponse = {
  /** The Amazon Web Services account ID associated with the registry. */
  registryId?: string;
  signingConfiguration?: SigningConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSigningConfigurationResponseSchema: Schema<DeleteSigningConfigurationResponse> =
  s.object<DeleteSigningConfigurationResponse>(
    {
      registryId: s.optional(s.string()),
      signingConfiguration: s.optional(s.lazy(() => signingConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
