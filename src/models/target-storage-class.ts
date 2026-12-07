import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The target storage class for the action. This is only present when the type is TRANSITION. */
export const TargetStorageClass = {
  Archive: "ARCHIVE",
} as const;
export type TargetStorageClass = (typeof TargetStorageClass)[keyof typeof TargetStorageClass] | (string & {});

export const targetStorageClassSchema: EnumSchema<TargetStorageClass> =
  s.enumOf<TargetStorageClass>(TargetStorageClass);
