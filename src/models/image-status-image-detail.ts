import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the image. */
export const ImageStatusImageDetail = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
  Activating: "ACTIVATING",
} as const;
export type ImageStatusImageDetail =
  | (typeof ImageStatusImageDetail)[keyof typeof ImageStatusImageDetail]
  | (string & {});

export const imageStatusImageDetailSchema: EnumSchema<ImageStatusImageDetail> =
  s.enumOf<ImageStatusImageDetail>(ImageStatusImageDetail);
