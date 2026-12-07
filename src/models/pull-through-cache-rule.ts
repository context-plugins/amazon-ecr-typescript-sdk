import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  upstreamRegistryPullThroughCacheRuleSchema,
  type UpstreamRegistryPullThroughCacheRule,
} from "./upstream-registry-pull-through-cache-rule.js";

export type PullThroughCacheRule = {
  /** The Amazon ECR repository prefix associated with the pull through cache rule. */
  ecrRepositoryPrefix?: string;
  /** The upstream registry URL associated with the pull through cache rule. */
  upstreamRegistryUrl?: string;
  /** The date and time the pull through cache was created. */
  createdAt?: Date;
  /**
   * The Amazon Web Services account ID associated with the registry the pull through cache rule is
   * associated with.
   */
  registryId?: string;
  /** The ARN of the Secrets Manager secret associated with the pull through cache rule. */
  credentialArn?: string;
  /** The ARN of the IAM role associated with the pull through cache rule. */
  customRoleArn?: string;
  /** The upstream repository prefix associated with the pull through cache rule. */
  upstreamRepositoryPrefix?: string;
  /** The name of the upstream source registry associated with the pull through cache rule. */
  upstreamRegistry?: UpstreamRegistryPullThroughCacheRule;
  /**
   * The date and time, in JavaScript date format, when the pull through cache rule was last
   * updated.
   */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pullThroughCacheRuleSchema: Schema<PullThroughCacheRule> = s.object<PullThroughCacheRule>(
  {
    ecrRepositoryPrefix: s.optional(s.string()),
    upstreamRegistryUrl: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    registryId: s.optional(s.string()),
    credentialArn: s.optional(s.string()),
    customRoleArn: s.optional(s.string()),
    upstreamRepositoryPrefix: s.optional(s.string()),
    upstreamRegistry: s.optional(s.lazy(() => upstreamRegistryPullThroughCacheRuleSchema)),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
