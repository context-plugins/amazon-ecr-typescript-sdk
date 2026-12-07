import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";
import { imageReplicationStatusSchema, type ImageReplicationStatus } from "./image-replication-status.js";

export type DescribeImageReplicationStatusResponse = {
  /** The repository name associated with the request. */
  repositoryName?: string;
  imageId?: ImageIdentifier;
  /** The replication status details for the images in the specified repository. */
  replicationStatuses?: ImageReplicationStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImageReplicationStatusResponseSchema: Schema<DescribeImageReplicationStatusResponse> =
  s.object<DescribeImageReplicationStatusResponse>(
    {
      repositoryName: s.optional(s.string()),
      imageId: s.optional(s.lazy(() => imageIdentifierSchema)),
      replicationStatuses: s.optional(s.array(s.lazy(() => imageReplicationStatusSchema))),
    },
    { additionalProperties: s.json() },
  );
