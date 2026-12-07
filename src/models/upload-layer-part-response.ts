import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UploadLayerPartResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The repository name associated with the request. */
  repositoryName?: string;
  /** The upload ID associated with the request. */
  uploadId?: string;
  /** The integer value of the last byte received in the request. */
  lastByteReceived?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uploadLayerPartResponseSchema: Schema<UploadLayerPartResponse> =
  s.object<UploadLayerPartResponse>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.optional(s.string()),
      uploadId: s.optional(s.string()),
      lastByteReceived: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
