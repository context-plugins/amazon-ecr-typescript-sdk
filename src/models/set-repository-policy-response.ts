import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetRepositoryPolicyResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The repository name associated with the request. */
  repositoryName?: string;
  /** The JSON repository policy text applied to the repository. */
  policyText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setRepositoryPolicyResponseSchema: Schema<SetRepositoryPolicyResponse> =
  s.object<SetRepositoryPolicyResponse>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.optional(s.string()),
      policyText: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
