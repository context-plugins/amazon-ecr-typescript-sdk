import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReferencedImageDetail = {
  /** The sha256 digest of the image manifest. */
  imageDigest?: string;
  /**
   * The size, in bytes, of the image in the repository. If the image is a manifest list, this is
   * the max size of all manifests in the list. Beginning with Docker version 1.9, the Docker client
   * compresses image layers before pushing them to a V2 Docker registry. The output of the docker
   * images command shows the uncompressed image size, so it might return a larger image size than
   * the image sizes that are returned by DescribeImages.
   */
  imageSizeInBytes?: number;
  /**
   * The date and time, expressed in standard JavaScript date format, which the current image tag
   * was pushed to the repository at.
   */
  imagePushedAt?: Date;
  /** The media type of the image manifest. */
  imageManifestMediaType?: string;
  /** The artifact media type of the image. */
  artifactMediaType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const referencedImageDetailSchema: Schema<ReferencedImageDetail> = s.object<ReferencedImageDetail>(
  {
    imageDigest: s.optional(s.string()),
    imageSizeInBytes: s.optional(s.int()),
    imagePushedAt: s.optional(s.dateTime()),
    imageManifestMediaType: s.optional(s.string()),
    artifactMediaType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
