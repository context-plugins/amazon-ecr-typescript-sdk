import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The image status with which to filter your DescribeImages results. Valid values are ACTIVE,
 * ARCHIVED, and ACTIVATING. If not specified, only images with ACTIVE status are returned.
 */
export const ImageStatusAmazonElasticContainerRegistryOperationsApi = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
  Activating: "ACTIVATING",
  Any: "ANY",
} as const;
export type ImageStatusAmazonElasticContainerRegistryOperationsApi =
  | (typeof ImageStatusAmazonElasticContainerRegistryOperationsApi)[keyof typeof ImageStatusAmazonElasticContainerRegistryOperationsApi]
  | (string & {});

export const imageStatusAmazonElasticContainerRegistryOperationsApiSchema: EnumSchema<ImageStatusAmazonElasticContainerRegistryOperationsApi> =
  s.enumOf<ImageStatusAmazonElasticContainerRegistryOperationsApi>(
    ImageStatusAmazonElasticContainerRegistryOperationsApi,
  );
