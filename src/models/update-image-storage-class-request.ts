import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";
import {
  targetStorageClassUpdateImageStorageClassRequestSchema,
  type TargetStorageClassUpdateImageStorageClassRequest,
} from "./target-storage-class-update-image-storage-class-request.js";

export type UpdateImageStorageClassRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the image to
   * transition. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository that contains the image to transition. */
  repositoryName: string;
  imageId: ImageIdentifier;
  /** The target storage class for the image. */
  targetStorageClass: TargetStorageClassUpdateImageStorageClassRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateImageStorageClassRequestSchema: Schema<UpdateImageStorageClassRequest> =
  s.object<UpdateImageStorageClassRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      imageId: imageIdentifierSchema,
      targetStorageClass: targetStorageClassUpdateImageStorageClassRequestSchema,
    },
    { additionalProperties: s.json() },
  );
