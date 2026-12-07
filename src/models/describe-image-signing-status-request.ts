import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";

export type DescribeImageSigningStatusRequest = {
  /** The name of the repository that contains the image. */
  repositoryName: string;
  imageId: ImageIdentifier;
  /**
   * The Amazon Web Services account ID associated with the registry that contains the repository.
   * If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImageSigningStatusRequestSchema: Schema<DescribeImageSigningStatusRequest> =
  s.object<DescribeImageSigningStatusRequest>(
    {
      repositoryName: s.string(),
      imageId: imageIdentifierSchema,
      registryId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
