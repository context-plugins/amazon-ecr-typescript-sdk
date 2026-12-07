import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";
import {
  statusReplicationBackfillResultSchema,
  type StatusReplicationBackfillResult,
} from "./status-replication-backfill-result.js";

export type ReplicationBackfillResult = {
  /** The name of the repository that contains the image. */
  repositoryName: string;
  imageId: ImageIdentifier;
  /** The replication status of the image. */
  status: StatusReplicationBackfillResult;
  /** The failure code for a replication that has failed. */
  failureCode?: string;
  /**
   * The distinct failure codes for the images referenced by a manifest list that failed to
   * replicate. Each failure code appears at most once, regardless of how many referenced images
   * failed with that code. This field is present only when the image is a manifest list.
   */
  subImageFailureCodes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationBackfillResultSchema: Schema<ReplicationBackfillResult> =
  s.object<ReplicationBackfillResult>(
    {
      repositoryName: s.string(),
      imageId: imageIdentifierSchema,
      status: statusReplicationBackfillResultSchema,
      failureCode: s.optional(s.string()),
      subImageFailureCodes: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
