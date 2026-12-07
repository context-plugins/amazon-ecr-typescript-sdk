import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLifecyclePolicyResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The repository name associated with the request. */
  repositoryName?: string;
  /** The JSON lifecycle policy text. */
  lifecyclePolicyText?: string;
  /** The time stamp of the last time that the lifecycle policy was run. */
  lastEvaluatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLifecyclePolicyResponseSchema: Schema<DeleteLifecyclePolicyResponse> =
  s.object<DeleteLifecyclePolicyResponse>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.optional(s.string()),
      lifecyclePolicyText: s.optional(s.string()),
      lastEvaluatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
