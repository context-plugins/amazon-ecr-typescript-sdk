import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the replication backfill. A newly started replication backfill is returned
 * with a status of PREPARING.
 */
export const StatusStartReplicationBackfillResponse = {
  Preparing: "PREPARING",
  InProgress: "IN_PROGRESS",
  Complete: "COMPLETE",
  Failed: "FAILED",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
} as const;
export type StatusStartReplicationBackfillResponse =
  | (typeof StatusStartReplicationBackfillResponse)[keyof typeof StatusStartReplicationBackfillResponse]
  | (string & {});

export const statusStartReplicationBackfillResponseSchema: EnumSchema<StatusStartReplicationBackfillResponse> =
  s.enumOf<StatusStartReplicationBackfillResponse>(StatusStartReplicationBackfillResponse);
