import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The storage class of the image. */
export const StorageClass = {
  Archive: "ARCHIVE",
  Standard: "STANDARD",
} as const;
export type StorageClass = (typeof StorageClass)[keyof typeof StorageClass] | (string & {});

export const storageClassSchema: EnumSchema<StorageClass> = s.enumOf<StorageClass>(StorageClass);
