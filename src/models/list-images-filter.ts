import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageStatusSchema, type ImageStatus } from "./image-status.js";
import { tagStatusSchema, type TagStatus } from "./tag-status.js";

export type ListImagesFilter = {
  /** The tag status with which to filter your ListImages results. */
  tagStatus?: TagStatus;
  /**
   * The image status with which to filter your ListImages results. Valid values are ACTIVE,
   * ARCHIVED, and ACTIVATING. If not specified, only images with ACTIVE status are returned.
   */
  imageStatus?: ImageStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImagesFilterSchema: Schema<ListImagesFilter> = s.object<ListImagesFilter>(
  {
    tagStatus: s.optional(s.lazy(() => tagStatusSchema)),
    imageStatus: s.optional(s.lazy(() => imageStatusSchema)),
  },
  { additionalProperties: s.json() },
);
