import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterPullTimeUpdateExclusionRequest = {
  /** The ARN of the IAM principal to exclude from having image pull times recorded. */
  principalArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerPullTimeUpdateExclusionRequestSchema: Schema<RegisterPullTimeUpdateExclusionRequest> =
  s.object<RegisterPullTimeUpdateExclusionRequest>(
    {
      principalArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
