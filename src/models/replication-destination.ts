import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplicationDestination = {
  /** The Region to replicate to. */
  region: string;
  /**
   * The Amazon Web Services account ID of the Amazon ECR private registry to replicate to. When
   * configuring cross-Region replication within your own registry, specify your own account ID.
   */
  registryId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationDestinationSchema: Schema<ReplicationDestination> = s.object<ReplicationDestination>(
  {
    region: s.string(),
    registryId: s.string(),
  },
  { additionalProperties: s.json() },
);
