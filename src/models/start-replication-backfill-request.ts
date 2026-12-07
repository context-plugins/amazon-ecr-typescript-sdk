import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationDestinationSchema, type ReplicationDestination } from "./replication-destination.js";

export type StartReplicationBackfillRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry from which to start the
   * replication backfill. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  destination: ReplicationDestination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startReplicationBackfillRequestSchema: Schema<StartReplicationBackfillRequest> =
  s.object<StartReplicationBackfillRequest>(
    {
      registryId: s.optional(s.string()),
      destination: replicationDestinationSchema,
    },
    { additionalProperties: s.json() },
  );
