import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterPullTimeUpdateExclusionResponse = {
  /** The ARN of the IAM principal that was added to the pull time update exclusion list. */
  principalArn?: string;
  /**
   * The date and time, expressed in standard JavaScript date format, when the exclusion was
   * created.
   */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerPullTimeUpdateExclusionResponseSchema: Schema<RegisterPullTimeUpdateExclusionResponse> =
  s.object<RegisterPullTimeUpdateExclusionResponse>(
    {
      principalArn: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
