import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the replication backfill. When you stop a replication backfill, its status
 * is STOPPED if the backfill is stopped immediately, or STOPPING if there are replications still in
 * progress that must complete before the backfill stops.
 */
export const StatusStopReplicationBackfillResponse = {
  Preparing: "PREPARING",
  InProgress: "IN_PROGRESS",
  Complete: "COMPLETE",
  Failed: "FAILED",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
} as const;
export type StatusStopReplicationBackfillResponse =
  | (typeof StatusStopReplicationBackfillResponse)[keyof typeof StatusStopReplicationBackfillResponse]
  | (string & {});

export const statusStopReplicationBackfillResponseSchema: EnumSchema<StatusStopReplicationBackfillResponse> =
  s.enumOf<StatusStopReplicationBackfillResponse>(StatusStopReplicationBackfillResponse);
