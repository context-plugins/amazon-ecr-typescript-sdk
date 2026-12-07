import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDownloadUrlForLayerResponse = {
  /** The pre-signed Amazon S3 download URL for the requested layer. */
  downloadUrl?: string;
  /** The digest of the image layer to download. */
  layerDigest?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDownloadUrlForLayerResponseSchema: Schema<GetDownloadUrlForLayerResponse> =
  s.object<GetDownloadUrlForLayerResponse>(
    {
      downloadUrl: s.optional(s.string()),
      layerDigest: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
