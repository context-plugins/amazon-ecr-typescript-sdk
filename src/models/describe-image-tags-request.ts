import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeImageTagsRequest = {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the
   * repository where images are described. If you do not specify a registry, the default public
   * registry is assumed.
   */
  registryId?: string;
  /** The name of the repository that contains the image tag details to describe. */
  repositoryName: string;
  /**
   * The nextToken value that's returned from a previous paginated DescribeImageTags request where
   * maxResults was used and the results exceeded the value of that parameter. Pagination continues
   * from the end of the previous results that returned the nextToken value. If there are no more
   * results to return, this value is null. If you specify images with imageIds, you can't use this
   * option.
   */
  nextToken?: string;
  /**
   * The maximum number of repository results that's returned by DescribeImageTags in paginated
   * output. When this parameter is used, DescribeImageTags only returns maxResults results in a
   * single page along with a nextToken response element. You can see the remaining results of the
   * initial request by sending another DescribeImageTags request with the returned nextToken value.
   * This value can be between 1 and 1000. If this parameter isn't used, then DescribeImageTags
   * returns up to 100 results and a nextToken value, if applicable. If you specify images with
   * imageIds, you can't use this option.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImageTagsRequestSchema: Schema<DescribeImageTagsRequest> =
  s.object<DescribeImageTagsRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
