import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartLifecyclePolicyPreviewRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the repository.
   * If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository to be evaluated. */
  repositoryName: string;
  /**
   * The policy to be evaluated against. If you do not specify a policy, the current policy for the
   * repository is used.
   */
  lifecyclePolicyText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startLifecyclePolicyPreviewRequestSchema: Schema<StartLifecyclePolicyPreviewRequest> =
  s.object<StartLifecyclePolicyPreviewRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      lifecyclePolicyText: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
