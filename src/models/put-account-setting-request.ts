import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutAccountSettingRequest = {
  /**
   * The name of the account setting, such as BASIC_SCAN_TYPE_VERSION, REGISTRY_POLICY_SCOPE, or
   * BLOB_MOUNTING.
   */
  name: string;
  /**
   * Setting value that is specified. Valid value for basic scan type: AWS_NATIVE. Valid values for
   * registry policy scope: V2. Valid values for blob mounting: ENABLED or DISABLED.
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAccountSettingRequestSchema: Schema<PutAccountSettingRequest> =
  s.object<PutAccountSettingRequest>(
    {
      name: s.string(),
      value: s.string(),
    },
    { additionalProperties: s.json() },
  );
