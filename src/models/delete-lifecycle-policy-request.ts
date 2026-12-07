import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLifecyclePolicyRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the repository.
   * If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository. */
  repositoryName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLifecyclePolicyRequestSchema: Schema<DeleteLifecyclePolicyRequest> =
  s.object<DeleteLifecyclePolicyRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
    },
    { additionalProperties: s.json() },
  );
