import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageStatusAmazonElasticContainerRegistryOperationsApiSchema,
  type ImageStatusAmazonElasticContainerRegistryOperationsApi,
} from "./image-status-amazon-elastic-container-registry-operations-api.js";
import {
  tagStatusAmazonElasticContainerRegistryOperationsApiSchema,
  type TagStatusAmazonElasticContainerRegistryOperationsApi,
} from "./tag-status-amazon-elastic-container-registry-operations-api.js";

export type DescribeImagesFilter = {
  /**
   * The tag status with which to filter your DescribeImages results. You can filter results based
   * on whether they are TAGGED or UNTAGGED.
   */
  tagStatus?: TagStatusAmazonElasticContainerRegistryOperationsApi;
  /**
   * The image status with which to filter your DescribeImages results. Valid values are ACTIVE,
   * ARCHIVED, and ACTIVATING. If not specified, only images with ACTIVE status are returned.
   */
  imageStatus?: ImageStatusAmazonElasticContainerRegistryOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImagesFilterSchema: Schema<DescribeImagesFilter> = s.object<DescribeImagesFilter>(
  {
    tagStatus: s.optional(s.lazy(() => tagStatusAmazonElasticContainerRegistryOperationsApiSchema)),
    imageStatus: s.optional(s.lazy(() => imageStatusAmazonElasticContainerRegistryOperationsApiSchema)),
  },
  { additionalProperties: s.json() },
);
