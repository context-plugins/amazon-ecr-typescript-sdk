import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationRuleSchema, type ReplicationRule } from "./replication-rule.js";

export type ReplicationConfiguration = {
  /**
   * An array of objects representing the replication destinations and repository filters for a
   * replication configuration.
   */
  rules: ReplicationRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationConfigurationSchema: Schema<ReplicationConfiguration> =
  s.object<ReplicationConfiguration>(
    {
      rules: s.array(s.lazy(() => replicationRuleSchema)),
    },
    { additionalProperties: s.json() },
  );
