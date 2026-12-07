import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UploadLayerPartRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry to which you are uploading
   * layer parts. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository to which you are uploading layer parts. */
  repositoryName: string;
  /**
   * The upload ID from a previous InitiateLayerUpload operation to associate with the layer part
   * upload.
   */
  uploadId: string;
  /** The position of the first byte of the layer part witin the overall image layer. */
  partFirstByte: number;
  /** The position of the last byte of the layer part within the overall image layer. */
  partLastByte: number;
  /** The base64-encoded layer part payload. */
  layerPartBlob: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uploadLayerPartRequestSchema: Schema<UploadLayerPartRequest> = s.object<UploadLayerPartRequest>(
  {
    registryId: s.optional(s.string()),
    repositoryName: s.string(),
    uploadId: s.string(),
    partFirstByte: s.int(),
    partLastByte: s.int(),
    layerPartBlob: s.string(),
  },
  { additionalProperties: s.json() },
);
