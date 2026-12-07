import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageSchema, type Image } from "./image.js";

export type PutImageResponse = {
  image?: Image;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putImageResponseSchema: Schema<PutImageResponse> = s.object<PutImageResponse>(
  {
    image: s.optional(s.lazy(() => imageSchema)),
  },
  { additionalProperties: s.json() },
);
