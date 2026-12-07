import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageTagDetailSchema, type ImageTagDetail } from "./image-tag-detail.js";

export type DescribeImageTagsResponse = {
  /** The image tag details for the images in the requested repository. */
  imageTagDetails?: ImageTagDetail[];
  /**
   * The nextToken value to include in a future DescribeImageTags request. When the results of a
   * DescribeImageTags request exceed maxResults, you can use this value to retrieve the next page
   * of results. If there are no more results to return, this value is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImageTagsResponseSchema: Schema<DescribeImageTagsResponse> =
  s.object<DescribeImageTagsResponse>(
    {
      imageTagDetails: s.optional(s.array(s.lazy(() => imageTagDetailSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
