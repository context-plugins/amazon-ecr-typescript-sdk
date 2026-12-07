import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationDestinationSchema, type ReplicationDestination } from "./replication-destination.js";
import { repositoryFilterSchema, type RepositoryFilter } from "./repository-filter.js";

export type ReplicationRule = {
  /** An array of objects representing the destination for a replication rule. */
  destinations: ReplicationDestination[];
  /**
   * An array of objects representing the filters for a replication rule. Specifying a repository
   * filter for a replication rule provides a method for controlling which repositories in a private
   * registry are replicated.
   */
  repositoryFilters?: RepositoryFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationRuleSchema: Schema<ReplicationRule> = s.object<ReplicationRule>(
  {
    destinations: s.array(s.lazy(() => replicationDestinationSchema)),
    repositoryFilters: s.optional(s.array(s.lazy(() => repositoryFilterSchema))),
  },
  { additionalProperties: s.json() },
);
