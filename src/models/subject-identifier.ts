import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubjectIdentifier = {
  /** The digest of the image. */
  imageDigest: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subjectIdentifierSchema: Schema<SubjectIdentifier> = s.object<SubjectIdentifier>(
  {
    imageDigest: s.string(),
  },
  { additionalProperties: s.json() },
);
