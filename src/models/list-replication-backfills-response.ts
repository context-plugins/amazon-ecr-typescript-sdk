import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationBackfillSummarySchema,
  type ReplicationBackfillSummary,
} from "./replication-backfill-summary.js";

export type ListReplicationBackfillsResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** A list of the replication backfills for the registry. */
  backfills?: ReplicationBackfillSummary[];
  /**
   * The nextToken value to include in a future ListReplicationBackfills request. When the results
   * of a ListReplicationBackfills request exceed maxResults, this value can be used to retrieve the
   * next page of results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReplicationBackfillsResponseSchema: Schema<ListReplicationBackfillsResponse> =
  s.object<ListReplicationBackfillsResponse>(
    {
      registryId: s.optional(s.string()),
      backfills: s.optional(s.array(s.lazy(() => replicationBackfillSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
