import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageAlreadyExistsException = {
  /** The error message associated with the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageAlreadyExistsExceptionSchema: Schema<ImageAlreadyExistsException> =
  s.object<ImageAlreadyExistsException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
