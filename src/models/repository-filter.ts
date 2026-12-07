import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RepositoryFilter = {
  /**
   * The repository filter details. When the PREFIX_MATCH filter type is specified, this value is
   * required and should be the repository name prefix to configure replication for.
   */
  filter: string;
  /**
   * The repository filter type. The only supported value is PREFIX_MATCH, which is a repository
   * name prefix specified with the filter parameter.
   *
   * @default "PREFIX_MATCH"
   */
  filterType?: "PREFIX_MATCH";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repositoryFilterSchema: Schema<RepositoryFilter> = s.object<RepositoryFilter>(
  {
    filter: s.string(),
    filterType: s.defaulted(s.literal("PREFIX_MATCH"), "PREFIX_MATCH"),
  },
  { additionalProperties: s.json() },
);
