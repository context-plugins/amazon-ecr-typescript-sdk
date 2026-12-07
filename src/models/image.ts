import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";

export type Image = {
  /** The Amazon Web Services account ID associated with the registry containing the image. */
  registryId?: string;
  /** The name of the repository associated with the image. */
  repositoryName?: string;
  imageId?: ImageIdentifier;
  /** The image manifest associated with the image. */
  imageManifest?: string;
  /** The manifest media type of the image. */
  imageManifestMediaType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageSchema: Schema<Image> = s.object<Image>(
  {
    registryId: s.optional(s.string()),
    repositoryName: s.optional(s.string()),
    imageId: s.optional(s.lazy(() => imageIdentifierSchema)),
    imageManifest: s.optional(s.string()),
    imageManifestMediaType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
