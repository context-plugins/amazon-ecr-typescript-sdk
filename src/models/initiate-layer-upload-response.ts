import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InitiateLayerUploadResponse = {
  /**
   * The upload ID for the layer upload. This parameter is passed to further UploadLayerPart and
   * CompleteLayerUpload operations.
   */
  uploadId?: string;
  /** The size, in bytes, that Amazon ECR expects future layer part uploads to be. */
  partSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const initiateLayerUploadResponseSchema: Schema<InitiateLayerUploadResponse> =
  s.object<InitiateLayerUploadResponse>(
    {
      uploadId: s.optional(s.string()),
      partSize: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
