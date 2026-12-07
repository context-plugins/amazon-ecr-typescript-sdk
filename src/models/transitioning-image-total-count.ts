import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  targetStorageClassTransitioningImageTotalCountSchema,
  type TargetStorageClassTransitioningImageTotalCount,
} from "./target-storage-class-transitioning-image-total-count.js";

export type TransitioningImageTotalCount = {
  /** The target storage class. */
  targetStorageClass?: TargetStorageClassTransitioningImageTotalCount;
  /** The total number of images transitioning to the storage class. */
  imageTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitioningImageTotalCountSchema: Schema<TransitioningImageTotalCount> =
  s.object<TransitioningImageTotalCount>(
    {
      targetStorageClass: s.optional(s.lazy(() => targetStorageClassTransitioningImageTotalCountSchema)),
      imageTotalCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
