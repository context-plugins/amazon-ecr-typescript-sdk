import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiEcrPublicServerException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiEcrPublicServerExceptionSchema: Schema<ApiEcrPublicServerException> =
  s.object<ApiEcrPublicServerException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
