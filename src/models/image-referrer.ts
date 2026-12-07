import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { artifactStatusSchema, type ArtifactStatus } from "./artifact-status.js";

export type ImageReferrer = {
  /** The digest of the artifact manifest. */
  digest: string;
  /** The media type of the artifact manifest. */
  mediaType: string;
  /** A string identifying the type of artifact. */
  artifactType?: string;
  /** The size, in bytes, of the artifact. */
  size: number;
  /** A map of annotations associated with the artifact. */
  annotations?: Record<string, string>;
  /** The status of the artifact. Valid values are ACTIVE, ARCHIVED, or ACTIVATING. */
  artifactStatus?: ArtifactStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageReferrerSchema: Schema<ImageReferrer> = s.object<ImageReferrer>(
  {
    digest: s.string(),
    mediaType: s.string(),
    artifactType: s.optional(s.string()),
    size: s.int(),
    annotations: s.optional(s.record(s.string(), s.string())),
    artifactStatus: s.optional(s.lazy(() => artifactStatusSchema)),
  },
  { additionalProperties: s.json() },
);
