import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BlockedByOrganizationPolicyExceptionError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blockedByOrganizationPolicyExceptionErrorSchema: Schema<BlockedByOrganizationPolicyExceptionError> =
  s.object<BlockedByOrganizationPolicyExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
