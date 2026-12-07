import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopReplicationBackfillRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the replication
   * backfill to stop. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The ID of the replication backfill to stop. */
  replicationBackfillId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopReplicationBackfillRequestSchema: Schema<StopReplicationBackfillRequest> =
  s.object<StopReplicationBackfillRequest>(
    {
      registryId: s.optional(s.string()),
      replicationBackfillId: s.string(),
    },
    { additionalProperties: s.json() },
  );
