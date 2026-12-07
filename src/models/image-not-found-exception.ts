import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageNotFoundException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageNotFoundExceptionSchema: Schema<ImageNotFoundException> = s.object<ImageNotFoundException>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
