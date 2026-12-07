import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusExpiredSchema, type StatusExpired } from "./status-expired.js";

export type StartLifecyclePolicyPreviewResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The repository name associated with the request. */
  repositoryName?: string;
  /** The JSON repository policy text. */
  lifecyclePolicyText?: string;
  /** The status of the lifecycle policy preview request. */
  status?: StatusExpired;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startLifecyclePolicyPreviewResponseSchema: Schema<StartLifecyclePolicyPreviewResponse> =
  s.object<StartLifecyclePolicyPreviewResponse>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.optional(s.string()),
      lifecyclePolicyText: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusExpiredSchema)),
    },
    { additionalProperties: s.json() },
  );
