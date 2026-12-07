import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  repositoryCreationTemplateSchema,
  type RepositoryCreationTemplate,
} from "./repository-creation-template.js";

export type DescribeRepositoryCreationTemplatesResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The details of the repository creation templates. */
  repositoryCreationTemplates?: RepositoryCreationTemplate[];
  /**
   * The nextToken value to include in a future DescribeRepositoryCreationTemplates request. When
   * the results of a DescribeRepositoryCreationTemplates request exceed maxResults, this value can
   * be used to retrieve the next page of results. This value is null when there are no more results
   * to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRepositoryCreationTemplatesResponseSchema: Schema<DescribeRepositoryCreationTemplatesResponse> =
  s.object<DescribeRepositoryCreationTemplatesResponse>(
    {
      registryId: s.optional(s.string()),
      repositoryCreationTemplates: s.optional(s.array(s.lazy(() => repositoryCreationTemplateSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
