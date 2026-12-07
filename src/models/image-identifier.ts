import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageIdentifier = {
  /** The sha256 digest of the image manifest. */
  imageDigest?: string;
  /** The tag used for the image. */
  imageTag?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageIdentifierSchema: Schema<ImageIdentifier> = s.object<ImageIdentifier>(
  {
    imageDigest: s.optional(s.string()),
    imageTag: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
