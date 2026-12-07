import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CompleteLayerUploadResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The repository name associated with the request. */
  repositoryName?: string;
  /** The upload ID associated with the layer. */
  uploadId?: string;
  /** The sha256 digest of the image layer. */
  layerDigest?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const completeLayerUploadResponseSchema: Schema<CompleteLayerUploadResponse> =
  s.object<CompleteLayerUploadResponse>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.optional(s.string()),
      uploadId: s.optional(s.string()),
      layerDigest: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
