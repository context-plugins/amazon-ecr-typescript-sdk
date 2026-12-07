import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referencedImageDetailSchema, type ReferencedImageDetail } from "./referenced-image-detail.js";

export type ImageTagDetail = {
  /** The tag that's associated with the image. */
  imageTag?: string;
  /** The time stamp that indicates when the image tag was created. */
  createdAt?: Date;
  imageDetail?: ReferencedImageDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageTagDetailSchema: Schema<ImageTagDetail> = s.object<ImageTagDetail>(
  {
    imageTag: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    imageDetail: s.optional(s.lazy(() => referencedImageDetailSchema)),
  },
  { additionalProperties: s.json() },
);
