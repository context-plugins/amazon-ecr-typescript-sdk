import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAccountSettingRequest = {
  /**
   * The name of the account setting, such as BASIC_SCAN_TYPE_VERSION, REGISTRY_POLICY_SCOPE, or
   * BLOB_MOUNTING.
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccountSettingRequestSchema: Schema<GetAccountSettingRequest> =
  s.object<GetAccountSettingRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
