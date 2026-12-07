import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resultStatusFilterSchema, type ResultStatusFilter } from "./result-status-filter.js";

export type DescribeReplicationBackfillResultsRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the replication
   * backfill to describe. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The ID of the replication backfill to describe. */
  replicationBackfillId: string;
  /**
   * The status used to filter the returned results. Each result has a status of COMPLETE or FAILED.
   * If you omit this parameter, results with both statuses are returned.
   */
  resultStatusFilter?: ResultStatusFilter;
  /**
   * The maximum number of replication backfill results returned by
   * DescribeReplicationBackfillResults in paginated output. When this parameter is used,
   * DescribeReplicationBackfillResults only returns maxResults results in a single page along with
   * a nextToken response element. The remaining results of the initial request can be seen by
   * sending another DescribeReplicationBackfillResults request with the returned nextToken value.
   * This value can be between 1 and 1000. If this parameter is not used, then
   * DescribeReplicationBackfillResults returns up to 100 results and a nextToken value, if
   * applicable.
   */
  maxResults?: number;
  /**
   * The nextToken value returned from a previous paginated DescribeReplicationBackfillResults
   * request where maxResults was used and the results exceeded the value of that parameter.
   * Pagination continues from the end of the previous results that returned the nextToken value.
   * This value is null when there are no more results to return. This token should be treated as an
   * opaque identifier that is only used to retrieve the next items in a list and not for other
   * programmatic purposes.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationBackfillResultsRequestSchema: Schema<DescribeReplicationBackfillResultsRequest> =
  s.object<DescribeReplicationBackfillResultsRequest>(
    {
      registryId: s.optional(s.string()),
      replicationBackfillId: s.string(),
      resultStatusFilter: s.optional(s.lazy(() => resultStatusFilterSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
