import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRepositoryPolicyRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the repository
   * policy to delete. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository that is associated with the repository policy to delete. */
  repositoryName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRepositoryPolicyRequestSchema: Schema<DeleteRepositoryPolicyRequest> =
  s.object<DeleteRepositoryPolicyRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
    },
    { additionalProperties: s.json() },
  );
