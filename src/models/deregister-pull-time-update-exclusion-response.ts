import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeregisterPullTimeUpdateExclusionResponse = {
  /** The ARN of the IAM principal that was removed from the pull time update exclusion list. */
  principalArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterPullTimeUpdateExclusionResponseSchema: Schema<DeregisterPullTimeUpdateExclusionResponse> =
  s.object<DeregisterPullTimeUpdateExclusionResponse>(
    {
      principalArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
