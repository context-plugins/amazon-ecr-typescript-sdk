import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAccountSettingResponse = {
  /** Retrieves the name of the account setting. */
  name?: string;
  /**
   * The setting value for the setting name. Valid value for basic scan type: AWS_NATIVE. Valid
   * values for registry policy scope: V2. Valid values for blob mounting: ENABLED or DISABLED.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccountSettingResponseSchema: Schema<GetAccountSettingResponse> =
  s.object<GetAccountSettingResponse>(
    {
      name: s.optional(s.string()),
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
