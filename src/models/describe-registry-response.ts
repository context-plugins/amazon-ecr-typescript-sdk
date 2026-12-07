import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationConfigurationSchema,
  type ReplicationConfiguration,
} from "./replication-configuration.js";

export type DescribeRegistryResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  replicationConfiguration?: ReplicationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRegistryResponseSchema: Schema<DescribeRegistryResponse> =
  s.object<DescribeRegistryResponse>(
    {
      registryId: s.optional(s.string()),
      replicationConfiguration: s.optional(s.lazy(() => replicationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
