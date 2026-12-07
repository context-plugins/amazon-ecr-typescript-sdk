import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the replication backfill. */
export const StatusDescribeReplicationBackfillResultsResponse = {
  Preparing: "PREPARING",
  InProgress: "IN_PROGRESS",
  Complete: "COMPLETE",
  Failed: "FAILED",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
} as const;
export type StatusDescribeReplicationBackfillResultsResponse =
  | (typeof StatusDescribeReplicationBackfillResultsResponse)[keyof typeof StatusDescribeReplicationBackfillResultsResponse]
  | (string & {});

export const statusDescribeReplicationBackfillResultsResponseSchema: EnumSchema<StatusDescribeReplicationBackfillResultsResponse> =
  s.enumOf<StatusDescribeReplicationBackfillResultsResponse>(
    StatusDescribeReplicationBackfillResultsResponse,
  );
