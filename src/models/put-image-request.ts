import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutImageRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the repository in
   * which to put the image. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository in which to put the image. */
  repositoryName: string;
  /** The image manifest corresponding to the image to be uploaded. */
  imageManifest: string;
  /**
   * The media type of the image manifest. If you push an image manifest that does not contain the
   * mediaType field, you must specify the imageManifestMediaType in the request.
   */
  imageManifestMediaType?: string;
  /** The tag to associate with the image. This parameter is optional. */
  imageTag?: string;
  /** The image digest of the image manifest corresponding to the image. */
  imageDigest?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putImageRequestSchema: Schema<PutImageRequest> = s.object<PutImageRequest>(
  {
    registryId: s.optional(s.string()),
    repositoryName: s.string(),
    imageManifest: s.string(),
    imageManifestMediaType: s.optional(s.string()),
    imageTag: s.optional(s.string()),
    imageDigest: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
