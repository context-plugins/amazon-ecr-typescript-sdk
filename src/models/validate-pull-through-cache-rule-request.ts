import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidatePullThroughCacheRuleRequest = {
  /** The repository name prefix associated with the pull through cache rule. */
  ecrRepositoryPrefix: string;
  /**
   * The registry ID associated with the pull through cache rule. If you do not specify a registry,
   * the default registry is assumed.
   */
  registryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validatePullThroughCacheRuleRequestSchema: Schema<ValidatePullThroughCacheRuleRequest> =
  s.object<ValidatePullThroughCacheRuleRequest>(
    {
      ecrRepositoryPrefix: s.string(),
      registryId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
