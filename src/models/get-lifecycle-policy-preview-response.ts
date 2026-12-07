import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecyclePolicyPreviewResultSchema,
  type LifecyclePolicyPreviewResult,
} from "./lifecycle-policy-preview-result.js";
import {
  lifecyclePolicyPreviewSummarySchema,
  type LifecyclePolicyPreviewSummary,
} from "./lifecycle-policy-preview-summary.js";
import { statusExpiredSchema, type StatusExpired } from "./status-expired.js";

export type GetLifecyclePolicyPreviewResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The repository name associated with the request. */
  repositoryName?: string;
  /** The JSON lifecycle policy text. */
  lifecyclePolicyText?: string;
  /** The status of the lifecycle policy preview request. */
  status?: StatusExpired;
  /**
   * The nextToken value to include in a future GetLifecyclePolicyPreview request. When the results
   * of a GetLifecyclePolicyPreview request exceed maxResults, this value can be used to retrieve
   * the next page of results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** The results of the lifecycle policy preview request. */
  previewResults?: LifecyclePolicyPreviewResult[];
  summary?: LifecyclePolicyPreviewSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLifecyclePolicyPreviewResponseSchema: Schema<GetLifecyclePolicyPreviewResponse> =
  s.object<GetLifecyclePolicyPreviewResponse>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.optional(s.string()),
      lifecyclePolicyText: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusExpiredSchema)),
      nextToken: s.optional(s.string()),
      previewResults: s.optional(s.array(s.lazy(() => lifecyclePolicyPreviewResultSchema))),
      summary: s.optional(s.lazy(() => lifecyclePolicyPreviewSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
