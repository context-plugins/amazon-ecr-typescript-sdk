import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRepositoryPolicyResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The repository name associated with the request. */
  repositoryName?: string;
  /** The JSON repository policy text associated with the repository. */
  policyText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRepositoryPolicyResponseSchema: Schema<GetRepositoryPolicyResponse> =
  s.object<GetRepositoryPolicyResponse>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.optional(s.string()),
      policyText: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
