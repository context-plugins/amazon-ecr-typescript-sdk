import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the image after the call to UpdateImageStorageClass is complete. Valid
 * values are ACTIVE, ARCHIVED, and ACTIVATING.
 */
export const ImageStatusUpdateImageStorageClassResponse = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
  Activating: "ACTIVATING",
} as const;
export type ImageStatusUpdateImageStorageClassResponse =
  | (typeof ImageStatusUpdateImageStorageClassResponse)[keyof typeof ImageStatusUpdateImageStorageClassResponse]
  | (string & {});

export const imageStatusUpdateImageStorageClassResponseSchema: EnumSchema<ImageStatusUpdateImageStorageClassResponse> =
  s.enumOf<ImageStatusUpdateImageStorageClassResponse>(ImageStatusUpdateImageStorageClassResponse);
