import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApi = {
  AmazonEc2ContainerRegistryV20150921DeregisterPullTimeUpdateExclusion:
    "AmazonEC2ContainerRegistry_V20150921.DeregisterPullTimeUpdateExclusion",
} as const;
export type XAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApi =
  | (typeof XAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApi)[keyof typeof XAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApi]
  | (string & {});

export const xAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApiSchema: EnumSchema<XAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApi> =
  s.enumOf<XAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApi>(
    XAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApi,
  );
