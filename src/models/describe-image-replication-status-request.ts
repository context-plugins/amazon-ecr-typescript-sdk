import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";

export type DescribeImageReplicationStatusRequest = {
  /** The name of the repository that the image is in. */
  repositoryName: string;
  imageId: ImageIdentifier;
  /**
   * The Amazon Web Services account ID associated with the registry. If you do not specify a
   * registry, the default registry is assumed.
   */
  registryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImageReplicationStatusRequestSchema: Schema<DescribeImageReplicationStatusRequest> =
  s.object<DescribeImageReplicationStatusRequest>(
    {
      repositoryName: s.string(),
      imageId: imageIdentifierSchema,
      registryId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
