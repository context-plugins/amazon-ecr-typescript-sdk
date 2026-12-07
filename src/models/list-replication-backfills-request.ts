import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListReplicationBackfillsRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry for which to list replication
   * backfills. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /**
   * The maximum number of replication backfill results returned by ListReplicationBackfills in
   * paginated output. When this parameter is used, ListReplicationBackfills only returns maxResults
   * results in a single page along with a nextToken response element. The remaining results of the
   * initial request can be seen by sending another ListReplicationBackfills request with the
   * returned nextToken value. This value can be between 1 and 50. If this parameter is not used,
   * then ListReplicationBackfills returns up to 25 results and a nextToken value, if applicable.
   */
  maxResults?: number;
  /**
   * The nextToken value returned from a previous paginated ListReplicationBackfills request where
   * maxResults was used and the results exceeded the value of that parameter. Pagination continues
   * from the end of the previous results that returned the nextToken value. This value is null when
   * there are no more results to return. This token should be treated as an opaque identifier that
   * is only used to retrieve the next items in a list and not for other programmatic purposes.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReplicationBackfillsRequestSchema: Schema<ListReplicationBackfillsRequest> =
  s.object<ListReplicationBackfillsRequest>(
    {
      registryId: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
