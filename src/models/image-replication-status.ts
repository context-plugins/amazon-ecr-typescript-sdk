import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type ImageReplicationStatus = {
  /** The destination Region for the image replication. */
  region?: string;
  /** The Amazon Web Services account ID associated with the registry to which the image belongs. */
  registryId?: string;
  /** The image replication status. */
  status?: Status;
  /** The failure code for a replication that has failed. */
  failureCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageReplicationStatusSchema: Schema<ImageReplicationStatus> = s.object<ImageReplicationStatus>(
  {
    region: s.optional(s.string()),
    registryId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
    failureCode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
