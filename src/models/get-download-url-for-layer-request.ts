import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDownloadUrlForLayerRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the image layer
   * to download. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository that is associated with the image layer to download. */
  repositoryName: string;
  /** The digest of the image layer to download. */
  layerDigest: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDownloadUrlForLayerRequestSchema: Schema<GetDownloadUrlForLayerRequest> =
  s.object<GetDownloadUrlForLayerRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      layerDigest: s.string(),
    },
    { additionalProperties: s.json() },
  );
