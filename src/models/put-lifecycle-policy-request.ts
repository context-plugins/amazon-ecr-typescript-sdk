import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutLifecyclePolicyRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the repository.
   * If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository to receive the policy. */
  repositoryName: string;
  /** The JSON repository policy text to apply to the repository. */
  lifecyclePolicyText: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putLifecyclePolicyRequestSchema: Schema<PutLifecyclePolicyRequest> =
  s.object<PutLifecyclePolicyRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      lifecyclePolicyText: s.string(),
    },
    { additionalProperties: s.json() },
  );
