import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApi = {
  AmazonEc2ContainerRegistryV20150921CreatePullThroughCacheRule:
    "AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule",
} as const;
export type XAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApi =
  | (typeof XAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApi)[keyof typeof XAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApi]
  | (string & {});

export const xAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApiSchema: EnumSchema<XAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApi> =
  s.enumOf<XAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApi>(
    XAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApi,
  );
