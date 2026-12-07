import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationDestinationSchema, type ReplicationDestination } from "./replication-destination.js";
import {
  statusStartReplicationBackfillResponseSchema,
  type StatusStartReplicationBackfillResponse,
} from "./status-start-replication-backfill-response.js";

export type StartReplicationBackfillResponse = {
  /**
   * The ID of the replication backfill that was started. Use this value to describe or stop the
   * backfill.
   */
  replicationBackfillId?: string;
  /** The registry ID associated with the request. */
  registryId?: string;
  destination?: ReplicationDestination;
  /**
   * The current status of the replication backfill. A newly started replication backfill is
   * returned with a status of PREPARING.
   */
  status?: StatusStartReplicationBackfillResponse;
  /** The date and time, in JavaScript date format, when the replication backfill was started. */
  startedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startReplicationBackfillResponseSchema: Schema<StartReplicationBackfillResponse> =
  s.object<StartReplicationBackfillResponse>(
    {
      replicationBackfillId: s.optional(s.string()),
      registryId: s.optional(s.string()),
      destination: s.optional(s.lazy(() => replicationDestinationSchema)),
      status: s.optional(s.lazy(() => statusStartReplicationBackfillResponseSchema)),
      startedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
