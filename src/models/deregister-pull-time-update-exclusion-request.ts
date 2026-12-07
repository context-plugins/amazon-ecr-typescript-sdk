import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeregisterPullTimeUpdateExclusionRequest = {
  /** The ARN of the IAM principal to remove from the pull time update exclusion list. */
  principalArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterPullTimeUpdateExclusionRequestSchema: Schema<DeregisterPullTimeUpdateExclusionRequest> =
  s.object<DeregisterPullTimeUpdateExclusionRequest>(
    {
      principalArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
