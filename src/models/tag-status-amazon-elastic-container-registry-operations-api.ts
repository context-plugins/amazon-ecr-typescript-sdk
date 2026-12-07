import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tag status with which to filter your DescribeImages results. You can filter results based on
 * whether they are TAGGED or UNTAGGED.
 */
export const TagStatusAmazonElasticContainerRegistryOperationsApi = {
  Tagged: "TAGGED",
  Untagged: "UNTAGGED",
  Any: "ANY",
} as const;
export type TagStatusAmazonElasticContainerRegistryOperationsApi =
  | (typeof TagStatusAmazonElasticContainerRegistryOperationsApi)[keyof typeof TagStatusAmazonElasticContainerRegistryOperationsApi]
  | (string & {});

export const tagStatusAmazonElasticContainerRegistryOperationsApiSchema: EnumSchema<TagStatusAmazonElasticContainerRegistryOperationsApi> =
  s.enumOf<TagStatusAmazonElasticContainerRegistryOperationsApi>(
    TagStatusAmazonElasticContainerRegistryOperationsApi,
  );
