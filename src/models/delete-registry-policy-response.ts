import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRegistryPolicyResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The contents of the registry permissions policy that was deleted. */
  policyText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRegistryPolicyResponseSchema: Schema<DeleteRegistryPolicyResponse> =
  s.object<DeleteRegistryPolicyResponse>(
    {
      registryId: s.optional(s.string()),
      policyText: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
