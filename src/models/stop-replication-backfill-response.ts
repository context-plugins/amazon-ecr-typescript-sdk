import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationDestinationSchema, type ReplicationDestination } from "./replication-destination.js";
import {
  statusStopReplicationBackfillResponseSchema,
  type StatusStopReplicationBackfillResponse,
} from "./status-stop-replication-backfill-response.js";

export type StopReplicationBackfillResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The ID of the replication backfill. */
  replicationBackfillId?: string;
  destination?: ReplicationDestination;
  /**
   * The current status of the replication backfill. When you stop a replication backfill, its
   * status is STOPPED if the backfill is stopped immediately, or STOPPING if there are replications
   * still in progress that must complete before the backfill stops.
   */
  status?: StatusStopReplicationBackfillResponse;
  /** The date and time, in JavaScript date format, when the replication backfill was started. */
  startedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopReplicationBackfillResponseSchema: Schema<StopReplicationBackfillResponse> =
  s.object<StopReplicationBackfillResponse>(
    {
      registryId: s.optional(s.string()),
      replicationBackfillId: s.optional(s.string()),
      destination: s.optional(s.lazy(() => replicationDestinationSchema)),
      status: s.optional(s.lazy(() => statusStopReplicationBackfillResponseSchema)),
      startedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
