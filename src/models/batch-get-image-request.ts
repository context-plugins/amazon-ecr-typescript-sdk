import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";

export type BatchGetImageRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the images to
   * describe. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The repository that contains the images to describe. */
  repositoryName: string;
  /**
   * A list of image ID references that correspond to images to describe. The format of the imageIds
   * reference is imageTag=tag or imageDigest=digest.
   */
  imageIds: ImageIdentifier[];
  /**
   * The accepted media types for the request. Valid values:
   * application/vnd.docker.distribution.manifest.v1+json |
   * application/vnd.docker.distribution.manifest.v2+json |
   * application/vnd.oci.image.manifest.v1+json
   */
  acceptedMediaTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetImageRequestSchema: Schema<BatchGetImageRequest> = s.object<BatchGetImageRequest>(
  {
    registryId: s.optional(s.string()),
    repositoryName: s.string(),
    imageIds: s.array(s.lazy(() => imageIdentifierSchema)),
    acceptedMediaTypes: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
