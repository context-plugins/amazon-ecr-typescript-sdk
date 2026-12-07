import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CompleteLayerUploadRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry to which to upload layers. If
   * you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository to associate with the image layer. */
  repositoryName: string;
  /**
   * The upload ID from a previous InitiateLayerUpload operation to associate with the image layer.
   */
  uploadId: string;
  /** The sha256 digest of the image layer. */
  layerDigests: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const completeLayerUploadRequestSchema: Schema<CompleteLayerUploadRequest> =
  s.object<CompleteLayerUploadRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      uploadId: s.string(),
      layerDigests: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
