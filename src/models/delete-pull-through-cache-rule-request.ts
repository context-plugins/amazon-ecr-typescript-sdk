import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePullThroughCacheRuleRequest = {
  /** The Amazon ECR repository prefix associated with the pull through cache rule to delete. */
  ecrRepositoryPrefix: string;
  /**
   * The Amazon Web Services account ID associated with the registry that contains the pull through
   * cache rule. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePullThroughCacheRuleRequestSchema: Schema<DeletePullThroughCacheRuleRequest> =
  s.object<DeletePullThroughCacheRuleRequest>(
    {
      ecrRepositoryPrefix: s.string(),
      registryId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
