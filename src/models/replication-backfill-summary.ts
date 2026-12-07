import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationBackfillProgressSchema,
  type ReplicationBackfillProgress,
} from "./replication-backfill-progress.js";
import { replicationDestinationSchema, type ReplicationDestination } from "./replication-destination.js";
import {
  statusDescribeReplicationBackfillResultsResponseSchema,
  type StatusDescribeReplicationBackfillResultsResponse,
} from "./status-describe-replication-backfill-results-response.js";

export type ReplicationBackfillSummary = {
  /** The ID of the replication backfill. */
  replicationBackfillId: string;
  destination: ReplicationDestination;
  /** The current status of the replication backfill. */
  status: StatusDescribeReplicationBackfillResultsResponse;
  /** The failure code for a replication backfill that has failed. */
  failureCode?: string;
  progress?: ReplicationBackfillProgress;
  /** The date and time, in JavaScript date format, when the replication backfill was started. */
  startedAt: Date;
  /**
   * The date and time, in JavaScript date format, when the replication backfill ended. This value
   * is null while the replication backfill is still in progress.
   */
  endedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationBackfillSummarySchema: Schema<ReplicationBackfillSummary> =
  s.object<ReplicationBackfillSummary>(
    {
      replicationBackfillId: s.string(),
      destination: replicationDestinationSchema,
      status: statusDescribeReplicationBackfillResultsResponseSchema,
      failureCode: s.optional(s.string()),
      progress: s.optional(s.lazy(() => replicationBackfillProgressSchema)),
      startedAt: s.dateTime(),
      endedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
