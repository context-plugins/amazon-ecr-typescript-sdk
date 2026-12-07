import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetRepositoryPolicyRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the repository.
   * If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository to receive the policy. */
  repositoryName: string;
  /**
   * The JSON repository policy text to apply to the repository. For more information, see Amazon
   * ECR repository policies in the Amazon Elastic Container Registry User Guide.
   */
  policyText: string;
  /**
   * If the policy you are attempting to set on a repository policy would prevent you from setting
   * another policy in the future, you must force the SetRepositoryPolicy operation. This is
   * intended to prevent accidental repository lock outs.
   */
  force?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setRepositoryPolicyRequestSchema: Schema<SetRepositoryPolicyRequest> =
  s.object<SetRepositoryPolicyRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      policyText: s.string(),
      force: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
