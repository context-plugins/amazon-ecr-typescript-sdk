import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { registrySchema, type Registry } from "./registry.js";

export type DescribeRegistriesResponse = {
  /** An object that contains the details for a public registry. */
  registries: Registry[];
  /**
   * The nextToken value to include in a future DescribeRepositories request. If the results of a
   * DescribeRepositories request exceed maxResults, you can use this value to retrieve the next
   * page of results. If there are no more results, this value is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRegistriesResponseSchema: Schema<DescribeRegistriesResponse> =
  s.object<DescribeRegistriesResponse>(
    {
      registries: s.array(s.lazy(() => registrySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
