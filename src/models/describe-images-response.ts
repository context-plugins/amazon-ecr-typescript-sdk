import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageDetailSchema, type ImageDetail } from "./image-detail.js";

export type DescribeImagesResponse = {
  /** A list of ImageDetail objects that contain data about the image. */
  imageDetails?: ImageDetail[];
  /**
   * The nextToken value to include in a future DescribeImages request. When the results of a
   * DescribeImages request exceed maxResults, this value can be used to retrieve the next page of
   * results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImagesResponseSchema: Schema<DescribeImagesResponse> = s.object<DescribeImagesResponse>(
  {
    imageDetails: s.optional(s.array(s.lazy(() => imageDetailSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
