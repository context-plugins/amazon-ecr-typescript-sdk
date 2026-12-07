import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRepositoryPolicyRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the repository.
   * If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository with the policy to retrieve. */
  repositoryName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRepositoryPolicyRequestSchema: Schema<GetRepositoryPolicyRequest> =
  s.object<GetRepositoryPolicyRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
    },
    { additionalProperties: s.json() },
  );
