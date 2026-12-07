import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScanningRepositoryFilter = {
  /** The filter to use when scanning. */
  filter: string;
  /** The type associated with the filter. @default "WILDCARD" */
  filterType?: "WILDCARD";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanningRepositoryFilterSchema: Schema<ScanningRepositoryFilter> =
  s.object<ScanningRepositoryFilter>(
    {
      filter: s.string(),
      filterType: s.defaulted(s.literal("WILDCARD"), "WILDCARD"),
    },
    { additionalProperties: s.json() },
  );
