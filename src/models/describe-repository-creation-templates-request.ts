import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeRepositoryCreationTemplatesRequest = {
  /**
   * The repository namespace prefixes associated with the repository creation templates to
   * describe. If this value is not specified, all repository creation templates are returned.
   */
  prefixes?: string[];
  /**
   * The nextToken value returned from a previous paginated DescribeRepositoryCreationTemplates
   * request where maxResults was used and the results exceeded the value of that parameter.
   * Pagination continues from the end of the previous results that returned the nextToken value.
   * This value is null when there are no more results to return. This token should be treated as an
   * opaque identifier that is only used to retrieve the next items in a list and not for other
   * programmatic purposes.
   */
  nextToken?: string;
  /**
   * The maximum number of repository results returned by DescribeRepositoryCreationTemplatesRequest
   * in paginated output. When this parameter is used, DescribeRepositoryCreationTemplatesRequest
   * only returns maxResults results in a single page along with a nextToken response element. The
   * remaining results of the initial request can be seen by sending another
   * DescribeRepositoryCreationTemplatesRequest request with the returned nextToken value. This
   * value can be between 1 and 1000. If this parameter is not used, then
   * DescribeRepositoryCreationTemplatesRequest returns up to 100 results and a nextToken
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRepositoryCreationTemplatesRequestSchema: Schema<DescribeRepositoryCreationTemplatesRequest> =
  s.object<DescribeRepositoryCreationTemplatesRequest>(
    {
      prefixes: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
