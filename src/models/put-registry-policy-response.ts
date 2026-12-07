import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutRegistryPolicyResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The JSON policy text for your registry. */
  policyText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRegistryPolicyResponseSchema: Schema<PutRegistryPolicyResponse> =
  s.object<PutRegistryPolicyResponse>(
    {
      registryId: s.optional(s.string()),
      policyText: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
