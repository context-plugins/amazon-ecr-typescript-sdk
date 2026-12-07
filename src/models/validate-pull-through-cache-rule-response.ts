import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidatePullThroughCacheRuleResponse = {
  /** The Amazon ECR repository prefix associated with the pull through cache rule. */
  ecrRepositoryPrefix?: string;
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The upstream registry URL associated with the pull through cache rule. */
  upstreamRegistryUrl?: string;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Secrets Manager secret associated
   * with the pull through cache rule.
   */
  credentialArn?: string;
  /** The ARN of the IAM role associated with the pull through cache rule. */
  customRoleArn?: string;
  /** The upstream repository prefix associated with the pull through cache rule. */
  upstreamRepositoryPrefix?: string;
  /**
   * Whether or not the pull through cache rule was validated. If true, Amazon ECR was able to reach
   * the upstream registry and authentication was successful. If false, there was an issue and
   * validation failed. The failure reason indicates the cause.
   */
  isValid?: boolean;
  /**
   * The reason the validation failed. For more details about possible causes and how to address
   * them, see Using pull through cache rules in the Amazon Elastic Container Registry User Guide.
   */
  failure?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validatePullThroughCacheRuleResponseSchema: Schema<ValidatePullThroughCacheRuleResponse> =
  s.object<ValidatePullThroughCacheRuleResponse>(
    {
      ecrRepositoryPrefix: s.optional(s.string()),
      registryId: s.optional(s.string()),
      upstreamRegistryUrl: s.optional(s.string()),
      credentialArn: s.optional(s.string()),
      customRoleArn: s.optional(s.string()),
      upstreamRepositoryPrefix: s.optional(s.string()),
      isValid: s.optional(s.boolean()),
      failure: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
