import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { repositorySchema, type Repository } from "./repository.js";

export type DescribeRepositoriesResponse = {
  /** A list of repository objects corresponding to valid repositories. */
  repositories?: Repository[];
  /**
   * The nextToken value to include in a future DescribeRepositories request. When the results of a
   * DescribeRepositories request exceed maxResults, this value can be used to retrieve the next
   * page of results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRepositoriesResponseSchema: Schema<DescribeRepositoriesResponse> =
  s.object<DescribeRepositoriesResponse>(
    {
      repositories: s.optional(s.array(s.lazy(() => repositorySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
