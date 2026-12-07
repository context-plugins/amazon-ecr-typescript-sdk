import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";

export type DescribeImageScanFindingsRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the repository in
   * which to describe the image scan findings for. If you do not specify a registry, the default
   * registry is assumed.
   */
  registryId?: string;
  /** The repository for the image for which to describe the scan findings. */
  repositoryName: string;
  imageId: ImageIdentifier;
  /**
   * The nextToken value returned from a previous paginated DescribeImageScanFindings request where
   * maxResults was used and the results exceeded the value of that parameter. Pagination continues
   * from the end of the previous results that returned the nextToken value. This value is null when
   * there are no more results to return.
   */
  nextToken?: string;
  /**
   * The maximum number of image scan results returned by DescribeImageScanFindings in paginated
   * output. When this parameter is used, DescribeImageScanFindings only returns maxResults results
   * in a single page along with a nextToken response element. The remaining results of the initial
   * request can be seen by sending another DescribeImageScanFindings request with the returned
   * nextToken value. This value can be between 1 and 1000. If this parameter is not used, then
   * DescribeImageScanFindings returns up to 100 results and a nextToken value, if applicable.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImageScanFindingsRequestSchema: Schema<DescribeImageScanFindingsRequest> =
  s.object<DescribeImageScanFindingsRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      imageId: imageIdentifierSchema,
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
