import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The image status with which to filter your ListImages results. Valid values are ACTIVE, ARCHIVED,
 * and ACTIVATING. If not specified, only images with ACTIVE status are returned.
 */
export const ImageStatus = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
  Activating: "ACTIVATING",
  Any: "ANY",
} as const;
export type ImageStatus = (typeof ImageStatus)[keyof typeof ImageStatus] | (string & {});

export const imageStatusSchema: EnumSchema<ImageStatus> = s.enumOf<ImageStatus>(ImageStatus);
