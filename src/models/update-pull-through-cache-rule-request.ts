import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdatePullThroughCacheRuleRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry associated with the pull
   * through cache rule. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The repository name prefix to use when caching images from the source registry. */
  ecrRepositoryPrefix: string;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Secrets Manager secret that
   * identifies the credentials to authenticate to the upstream registry.
   */
  credentialArn?: string;
  /**
   * Amazon Resource Name (ARN) of the IAM role to be assumed by Amazon ECR to authenticate to the
   * ECR upstream registry. This role must be in the same account as the registry that you are
   * configuring.
   */
  customRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePullThroughCacheRuleRequestSchema: Schema<UpdatePullThroughCacheRuleRequest> =
  s.object<UpdatePullThroughCacheRuleRequest>(
    {
      registryId: s.optional(s.string()),
      ecrRepositoryPrefix: s.string(),
      credentialArn: s.optional(s.string()),
      customRoleArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
