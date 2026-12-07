import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageTagMutabilityExclusionFilter = {
  /**
   * The type of filter to apply for excluding image tags from mutability settings.
   *
   * @default "WILDCARD"
   */
  filterType?: "WILDCARD";
  /** The filter value used to match image tags for exclusion from mutability settings. */
  filter: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageTagMutabilityExclusionFilterSchema: Schema<ImageTagMutabilityExclusionFilter> =
  s.object<ImageTagMutabilityExclusionFilter>(
    {
      filterType: s.defaulted(s.literal("WILDCARD"), "WILDCARD"),
      filter: s.string(),
    },
    { additionalProperties: s.json() },
  );
