import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";

export type BatchDeleteImageRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the image to
   * delete. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The repository that contains the image to delete. */
  repositoryName: string;
  /**
   * A list of image ID references that correspond to images to delete. The format of the imageIds
   * reference is imageTag=tag or imageDigest=digest.
   */
  imageIds: ImageIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteImageRequestSchema: Schema<BatchDeleteImageRequest> =
  s.object<BatchDeleteImageRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      imageIds: s.array(s.lazy(() => imageIdentifierSchema)),
    },
    { additionalProperties: s.json() },
  );
