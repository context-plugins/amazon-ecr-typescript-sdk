import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listImageReferrersFilterSchema,
  type ListImageReferrersFilter,
} from "./list-image-referrers-filter.js";
import { subjectIdentifierSchema, type SubjectIdentifier } from "./subject-identifier.js";

export type ListImageReferrersRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the repository in
   * which to list image referrers. If you do not specify a registry, the default registry is
   * assumed.
   */
  registryId?: string;
  /** The name of the repository that contains the subject image. */
  repositoryName: string;
  subjectId: SubjectIdentifier;
  filter?: ListImageReferrersFilter;
  /**
   * The nextToken value returned from a previous paginated ListImageReferrers request where
   * maxResults was used and the results exceeded the value of that parameter. Pagination continues
   * from the end of the previous results that returned the nextToken value. This value is null when
   * there are no more results to return. This token should be treated as an opaque identifier that
   * is only used to retrieve the next items in a list and not for other programmatic purposes.
   */
  nextToken?: string;
  /**
   * The maximum number of image referrer results returned by ListImageReferrers in paginated
   * output. When this parameter is used, ListImageReferrers only returns maxResults results in a
   * single page along with a nextToken response element. The remaining results of the initial
   * request can be seen by sending another ListImageReferrers request with the returned nextToken
   * value. This value can be between 1 and 50. If this parameter is not used, then
   * ListImageReferrers returns up to 20 results and a nextToken value, if applicable.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImageReferrersRequestSchema: Schema<ListImageReferrersRequest> =
  s.object<ListImageReferrersRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      subjectId: subjectIdentifierSchema,
      filter: s.optional(s.lazy(() => listImageReferrersFilterSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
