import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";
import {
  imageStatusUpdateImageStorageClassResponseSchema,
  type ImageStatusUpdateImageStorageClassResponse,
} from "./image-status-update-image-storage-class-response.js";

export type UpdateImageStorageClassResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The repository name associated with the request. */
  repositoryName?: string;
  imageId?: ImageIdentifier;
  /**
   * The current status of the image after the call to UpdateImageStorageClass is complete. Valid
   * values are ACTIVE, ARCHIVED, and ACTIVATING.
   */
  imageStatus?: ImageStatusUpdateImageStorageClassResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateImageStorageClassResponseSchema: Schema<UpdateImageStorageClassResponse> =
  s.object<UpdateImageStorageClassResponse>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.optional(s.string()),
      imageId: s.optional(s.lazy(() => imageIdentifierSchema)),
      imageStatus: s.optional(s.lazy(() => imageStatusUpdateImageStorageClassResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
