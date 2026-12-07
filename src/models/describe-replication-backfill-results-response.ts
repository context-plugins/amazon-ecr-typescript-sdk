import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationBackfillProgressSchema,
  type ReplicationBackfillProgress,
} from "./replication-backfill-progress.js";
import {
  replicationBackfillResultSchema,
  type ReplicationBackfillResult,
} from "./replication-backfill-result.js";
import { replicationDestinationSchema, type ReplicationDestination } from "./replication-destination.js";
import {
  statusDescribeReplicationBackfillResultsResponseSchema,
  type StatusDescribeReplicationBackfillResultsResponse,
} from "./status-describe-replication-backfill-results-response.js";

export type DescribeReplicationBackfillResultsResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The ID of the replication backfill. */
  replicationBackfillId?: string;
  destination?: ReplicationDestination;
  /** The current status of the replication backfill. */
  status?: StatusDescribeReplicationBackfillResultsResponse;
  /** The failure code for a replication backfill that has failed. */
  failureCode?: string;
  progress?: ReplicationBackfillProgress;
  /**
   * The per-image results for the replication backfill. Results are available only after the
   * replication backfill reaches a terminal status.
   */
  results?: ReplicationBackfillResult[];
  /** The date and time, in JavaScript date format, when the replication backfill was started. */
  startedAt?: Date;
  /**
   * The date and time, in JavaScript date format, when the replication backfill ended. This value
   * is null while the replication backfill is still in progress.
   */
  endedAt?: Date;
  /**
   * The nextToken value to include in a future DescribeReplicationBackfillResults request. When the
   * results of a DescribeReplicationBackfillResults request exceed maxResults, this value can be
   * used to retrieve the next page of results. This value is null when there are no more results to
   * return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationBackfillResultsResponseSchema: Schema<DescribeReplicationBackfillResultsResponse> =
  s.object<DescribeReplicationBackfillResultsResponse>(
    {
      registryId: s.optional(s.string()),
      replicationBackfillId: s.optional(s.string()),
      destination: s.optional(s.lazy(() => replicationDestinationSchema)),
      status: s.optional(s.lazy(() => statusDescribeReplicationBackfillResultsResponseSchema)),
      failureCode: s.optional(s.string()),
      progress: s.optional(s.lazy(() => replicationBackfillProgressSchema)),
      results: s.optional(s.array(s.lazy(() => replicationBackfillResultSchema))),
      startedAt: s.optional(s.dateTime()),
      endedAt: s.optional(s.dateTime()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
