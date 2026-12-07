import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  artifactStatusListImageReferrersFilterSchema,
  type ArtifactStatusListImageReferrersFilter,
} from "./artifact-status-list-image-referrers-filter.js";

export type ListImageReferrersFilter = {
  /** The artifact types with which to filter your ListImageReferrers results. */
  artifactTypes?: string[];
  /**
   * The artifact status with which to filter your ListImageReferrers results. Valid values are
   * ACTIVE, ARCHIVED, ACTIVATING, or ANY. If not specified, only artifacts with ACTIVE status are
   * returned.
   */
  artifactStatus?: ArtifactStatusListImageReferrersFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImageReferrersFilterSchema: Schema<ListImageReferrersFilter> =
  s.object<ListImageReferrersFilter>(
    {
      artifactTypes: s.optional(s.array(s.string())),
      artifactStatus: s.optional(s.lazy(() => artifactStatusListImageReferrersFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
