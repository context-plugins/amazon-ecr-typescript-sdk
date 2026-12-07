import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The target storage class for the image. */
export const TargetStorageClassUpdateImageStorageClassRequest = {
  Standard: "STANDARD",
  Archive: "ARCHIVE",
} as const;
export type TargetStorageClassUpdateImageStorageClassRequest =
  | (typeof TargetStorageClassUpdateImageStorageClassRequest)[keyof typeof TargetStorageClassUpdateImageStorageClassRequest]
  | (string & {});

export const targetStorageClassUpdateImageStorageClassRequestSchema: EnumSchema<TargetStorageClassUpdateImageStorageClassRequest> =
  s.enumOf<TargetStorageClassUpdateImageStorageClassRequest>(
    TargetStorageClassUpdateImageStorageClassRequest,
  );
