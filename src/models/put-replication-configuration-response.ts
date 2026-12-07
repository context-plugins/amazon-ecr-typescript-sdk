import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationConfigurationSchema,
  type ReplicationConfiguration,
} from "./replication-configuration.js";

export type PutReplicationConfigurationResponse = {
  replicationConfiguration?: ReplicationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putReplicationConfigurationResponseSchema: Schema<PutReplicationConfigurationResponse> =
  s.object<PutReplicationConfigurationResponse>(
    {
      replicationConfiguration: s.optional(s.lazy(() => replicationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
