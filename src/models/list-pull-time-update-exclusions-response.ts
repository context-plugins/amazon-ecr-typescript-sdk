import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPullTimeUpdateExclusionsResponse = {
  /**
   * The list of IAM principal ARNs that are excluded from having their image pull times recorded.
   */
  pullTimeUpdateExclusions?: string[];
  /**
   * The nextToken value to include in a future ListPullTimeUpdateExclusions request. When the
   * results of a ListPullTimeUpdateExclusions request exceed maxResults, this value can be used to
   * retrieve the next page of results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPullTimeUpdateExclusionsResponseSchema: Schema<ListPullTimeUpdateExclusionsResponse> =
  s.object<ListPullTimeUpdateExclusionsResponse>(
    {
      pullTimeUpdateExclusions: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
