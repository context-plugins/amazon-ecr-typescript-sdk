import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePullThroughCacheRuleResponse = {
  /** The Amazon ECR repository prefix associated with the request. */
  ecrRepositoryPrefix?: string;
  /** The upstream registry URL associated with the pull through cache rule. */
  upstreamRegistryUrl?: string;
  /** The timestamp associated with the pull through cache rule. */
  createdAt?: Date;
  /** The registry ID associated with the request. */
  registryId?: string;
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

export const deletePullThroughCacheRuleResponseSchema: Schema<DeletePullThroughCacheRuleResponse> =
  s.object<DeletePullThroughCacheRuleResponse>(
    {
      ecrRepositoryPrefix: s.optional(s.string()),
      upstreamRegistryUrl: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      registryId: s.optional(s.string()),
      credentialArn: s.optional(s.string()),
      customRoleArn: s.optional(s.string()),
      upstreamRepositoryPrefix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
