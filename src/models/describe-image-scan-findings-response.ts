import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";
import { imageScanFindingsSchema, type ImageScanFindings } from "./image-scan-findings.js";
import { imageScanStatusSchema, type ImageScanStatus } from "./image-scan-status.js";

export type DescribeImageScanFindingsResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The repository name associated with the request. */
  repositoryName?: string;
  imageId?: ImageIdentifier;
  imageScanStatus?: ImageScanStatus;
  imageScanFindings?: ImageScanFindings;
  /**
   * The nextToken value to include in a future DescribeImageScanFindings request. When the results
   * of a DescribeImageScanFindings request exceed maxResults, this value can be used to retrieve
   * the next page of results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImageScanFindingsResponseSchema: Schema<DescribeImageScanFindingsResponse> =
  s.object<DescribeImageScanFindingsResponse>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.optional(s.string()),
      imageId: s.optional(s.lazy(() => imageIdentifierSchema)),
      imageScanStatus: s.optional(s.lazy(() => imageScanStatusSchema)),
      imageScanFindings: s.optional(s.lazy(() => imageScanFindingsSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
