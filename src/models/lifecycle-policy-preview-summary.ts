import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitioningImageTotalCountSchema,
  type TransitioningImageTotalCount,
} from "./transitioning-image-total-count.js";

export type LifecyclePolicyPreviewSummary = {
  /** The number of expiring images. */
  expiringImageTotalCount?: number;
  /**
   * The total count of images that will be transitioned to each storage class. This field is only
   * present if at least one image will be transitoned in the summary.
   */
  transitioningImageTotalCounts?: TransitioningImageTotalCount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyPreviewSummarySchema: Schema<LifecyclePolicyPreviewSummary> =
  s.object<LifecyclePolicyPreviewSummary>(
    {
      expiringImageTotalCount: s.optional(s.int()),
      transitioningImageTotalCounts: s.optional(s.array(s.lazy(() => transitioningImageTotalCountSchema))),
    },
    { additionalProperties: s.json() },
  );
