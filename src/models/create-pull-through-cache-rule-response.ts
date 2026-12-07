import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  upstreamRegistryCreatePullThroughCacheRuleResponseSchema,
  type UpstreamRegistryCreatePullThroughCacheRuleResponse,
} from "./upstream-registry-create-pull-through-cache-rule-response.js";

export type CreatePullThroughCacheRuleResponse = {
  /** The Amazon ECR repository prefix associated with the pull through cache rule. */
  ecrRepositoryPrefix?: string;
  /** The upstream registry URL associated with the pull through cache rule. */
  upstreamRegistryUrl?: string;
  /** The date and time, in JavaScript date format, when the pull through cache rule was created. */
  createdAt?: Date;
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The name of the upstream registry associated with the pull through cache rule. */
  upstreamRegistry?: UpstreamRegistryCreatePullThroughCacheRuleResponse;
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

export const createPullThroughCacheRuleResponseSchema: Schema<CreatePullThroughCacheRuleResponse> =
  s.object<CreatePullThroughCacheRuleResponse>(
    {
      ecrRepositoryPrefix: s.optional(s.string()),
      upstreamRegistryUrl: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      registryId: s.optional(s.string()),
      upstreamRegistry: s.optional(s.lazy(() => upstreamRegistryCreatePullThroughCacheRuleResponseSchema)),
      credentialArn: s.optional(s.string()),
      customRoleArn: s.optional(s.string()),
      upstreamRepositoryPrefix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
