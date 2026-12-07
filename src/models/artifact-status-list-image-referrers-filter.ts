import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The artifact status with which to filter your ListImageReferrers results. Valid values are
 * ACTIVE, ARCHIVED, ACTIVATING, or ANY. If not specified, only artifacts with ACTIVE status are
 * returned.
 */
export const ArtifactStatusListImageReferrersFilter = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
  Activating: "ACTIVATING",
  Any: "ANY",
} as const;
export type ArtifactStatusListImageReferrersFilter =
  | (typeof ArtifactStatusListImageReferrersFilter)[keyof typeof ArtifactStatusListImageReferrersFilter]
  | (string & {});

export const artifactStatusListImageReferrersFilterSchema: EnumSchema<ArtifactStatusListImageReferrersFilter> =
  s.enumOf<ArtifactStatusListImageReferrersFilter>(ArtifactStatusListImageReferrersFilter);
