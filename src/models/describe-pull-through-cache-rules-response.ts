import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pullThroughCacheRuleSchema, type PullThroughCacheRule } from "./pull-through-cache-rule.js";

export type DescribePullThroughCacheRulesResponse = {
  /** The details of the pull through cache rules. */
  pullThroughCacheRules?: PullThroughCacheRule[];
  /**
   * The nextToken value to include in a future DescribePullThroughCacheRulesRequest request. When
   * the results of a DescribePullThroughCacheRulesRequest request exceed maxResults, this value can
   * be used to retrieve the next page of results. This value is null when there are no more results
   * to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePullThroughCacheRulesResponseSchema: Schema<DescribePullThroughCacheRulesResponse> =
  s.object<DescribePullThroughCacheRulesResponse>(
    {
      pullThroughCacheRules: s.optional(s.array(s.lazy(() => pullThroughCacheRuleSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
