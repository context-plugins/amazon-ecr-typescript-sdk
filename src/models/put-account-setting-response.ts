import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutAccountSettingResponse = {
  /** Retrieves the name of the account setting. */
  name?: string;
  /** Retrieves the value of the specified account setting. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAccountSettingResponseSchema: Schema<PutAccountSettingResponse> =
  s.object<PutAccountSettingResponse>(
    {
      name: s.optional(s.string()),
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
