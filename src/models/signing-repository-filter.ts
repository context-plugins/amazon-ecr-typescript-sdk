import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SigningRepositoryFilter = {
  /**
   * The filter value used to match repository names. When using WILDCARD_MATCH, the * character
   * matches any sequence of characters. Examples: myapp/* - Matches all repositories starting with
   * myapp/ *&#47;production - Matches all repositories ending with /production *prod* - Matches all
   * repositories containing prod
   */
  filter: string;
  /**
   * The type of filter to apply. Currently, only WILDCARD_MATCH is supported, which uses wildcard
   * patterns to match repository names.
   *
   * @default "WILDCARD_MATCH"
   */
  filterType?: "WILDCARD_MATCH";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signingRepositoryFilterSchema: Schema<SigningRepositoryFilter> =
  s.object<SigningRepositoryFilter>(
    {
      filter: s.string(),
      filterType: s.defaulted(s.literal("WILDCARD_MATCH"), "WILDCARD_MATCH"),
    },
    { additionalProperties: s.json() },
  );
