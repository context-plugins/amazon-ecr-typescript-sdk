import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the artifact. Valid values are ACTIVE, ARCHIVED, or ACTIVATING. */
export const ArtifactStatus = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
  Activating: "ACTIVATING",
} as const;
export type ArtifactStatus = (typeof ArtifactStatus)[keyof typeof ArtifactStatus] | (string & {});

export const artifactStatusSchema: EnumSchema<ArtifactStatus> = s.enumOf<ArtifactStatus>(ArtifactStatus);
