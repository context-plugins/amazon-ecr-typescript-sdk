import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRegistryPolicyResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The JSON text of the permissions policy for a registry. */
  policyText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRegistryPolicyResponseSchema: Schema<GetRegistryPolicyResponse> =
  s.object<GetRegistryPolicyResponse>(
    {
      registryId: s.optional(s.string()),
      policyText: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
