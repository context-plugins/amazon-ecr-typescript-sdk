import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";

export type StartImageScanRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the repository in
   * which to start an image scan request. If you do not specify a registry, the default registry is
   * assumed.
   */
  registryId?: string;
  /** The name of the repository that contains the images to scan. */
  repositoryName: string;
  imageId: ImageIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startImageScanRequestSchema: Schema<StartImageScanRequest> = s.object<StartImageScanRequest>(
  {
    registryId: s.optional(s.string()),
    repositoryName: s.string(),
    imageId: imageIdentifierSchema,
  },
  { additionalProperties: s.json() },
);
