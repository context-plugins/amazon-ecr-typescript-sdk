import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageFailureSchema, type ImageFailure } from "./image-failure.js";
import { imageSchema, type Image } from "./image.js";

export type BatchGetImageResponse = {
  /** A list of image objects corresponding to the image references in the request. */
  images?: Image[];
  /** Any failures associated with the call. */
  failures?: ImageFailure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetImageResponseSchema: Schema<BatchGetImageResponse> = s.object<BatchGetImageResponse>(
  {
    images: s.optional(s.array(s.lazy(() => imageSchema))),
    failures: s.optional(s.array(s.lazy(() => imageFailureSchema))),
  },
  { additionalProperties: s.json() },
);
