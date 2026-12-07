import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApi = {
  AmazonEc2ContainerRegistryV20150921DeleteLifecyclePolicy:
    "AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy",
} as const;
export type XAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApi =
  | (typeof XAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApi)[keyof typeof XAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApi]
  | (string & {});

export const xAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApiSchema: EnumSchema<XAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApi> =
  s.enumOf<XAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApi>(
    XAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApi,
  );
