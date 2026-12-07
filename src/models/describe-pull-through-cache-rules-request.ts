import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribePullThroughCacheRulesRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry to return the pull through
   * cache rules for. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /**
   * The Amazon ECR repository prefixes associated with the pull through cache rules to return. If
   * no repository prefix value is specified, all pull through cache rules are returned.
   */
  ecrRepositoryPrefixes?: string[];
  /**
   * The nextToken value returned from a previous paginated DescribePullThroughCacheRulesRequest
   * request where maxResults was used and the results exceeded the value of that parameter.
   * Pagination continues from the end of the previous results that returned the nextToken value.
   * This value is null when there are no more results to return.
   */
  nextToken?: string;
  /**
   * The maximum number of pull through cache rules returned by DescribePullThroughCacheRulesRequest
   * in paginated output. When this parameter is used, DescribePullThroughCacheRulesRequest only
   * returns maxResults results in a single page along with a nextToken response element. The
   * remaining results of the initial request can be seen by sending another
   * DescribePullThroughCacheRulesRequest request with the returned nextToken value. This value can
   * be between 1 and 1000. If this parameter is not used, then DescribePullThroughCacheRulesRequest
   * returns up to 100 results and a nextToken value, if applicab
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePullThroughCacheRulesRequestSchema: Schema<DescribePullThroughCacheRulesRequest> =
  s.object<DescribePullThroughCacheRulesRequest>(
    {
      registryId: s.optional(s.string()),
      ecrRepositoryPrefixes: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
