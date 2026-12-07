import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationConfigurationSchema,
  type ReplicationConfiguration,
} from "./replication-configuration.js";

export type PutReplicationConfigurationRequest = {
  replicationConfiguration: ReplicationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putReplicationConfigurationRequestSchema: Schema<PutReplicationConfigurationRequest> =
  s.object<PutReplicationConfigurationRequest>(
    {
      replicationConfiguration: replicationConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
