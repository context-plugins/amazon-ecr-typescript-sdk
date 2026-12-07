import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplicationBackfillProgress = {
  /**
   * The total number of replications that the backfill will perform. Each image and tag combination
   * is counted as a single replication.
   */
  totalReplicationCount: number;
  /** The number of replications that have completed successfully. */
  completedReplicationCount: number;
  /** The number of replications that have failed. */
  failedReplicationCount: number;
  /**
   * The distinct failure codes for the replications that have failed. Each failure code appears at
   * most once, regardless of how many replications failed with that code.
   */
  failureCodes: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationBackfillProgressSchema: Schema<ReplicationBackfillProgress> =
  s.object<ReplicationBackfillProgress>(
    {
      totalReplicationCount: s.int(),
      completedReplicationCount: s.int(),
      failedReplicationCount: s.int(),
      failureCodes: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
