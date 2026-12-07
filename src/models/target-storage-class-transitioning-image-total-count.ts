import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The target storage class. */
export const TargetStorageClassTransitioningImageTotalCount = {
  Archive: "ARCHIVE",
} as const;
export type TargetStorageClassTransitioningImageTotalCount =
  | (typeof TargetStorageClassTransitioningImageTotalCount)[keyof typeof TargetStorageClassTransitioningImageTotalCount]
  | (string & {});

export const targetStorageClassTransitioningImageTotalCountSchema: EnumSchema<TargetStorageClassTransitioningImageTotalCount> =
  s.enumOf<TargetStorageClassTransitioningImageTotalCount>(TargetStorageClassTransitioningImageTotalCount);
