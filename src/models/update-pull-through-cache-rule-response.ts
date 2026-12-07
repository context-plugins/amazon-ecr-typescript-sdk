import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdatePullThroughCacheRuleResponse = {
  /** The Amazon ECR repository prefix associated with the pull through cache rule. */
  ecrRepositoryPrefix?: string;
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The date and time, in JavaScript date format, when the pull through cache rule was updated. */
  updatedAt?: Date;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Secrets Manager secret associated
   * with the pull through cache rule.
   */
  credentialArn?: string;
  /** The ARN of the IAM role associated with the pull through cache rule. */
  customRoleArn?: string;
  /** The upstream repository prefix associated with the pull through cache rule. */
  upstreamRepositoryPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePullThroughCacheRuleResponseSchema: Schema<UpdatePullThroughCacheRuleResponse> =
  s.object<UpdatePullThroughCacheRuleResponse>(
    {
      ecrRepositoryPrefix: s.optional(s.string()),
      registryId: s.optional(s.string()),
      updatedAt: s.optional(s.dateTime()),
      credentialArn: s.optional(s.string()),
      customRoleArn: s.optional(s.string()),
      upstreamRepositoryPrefix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
