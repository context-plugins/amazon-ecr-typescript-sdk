import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonElasticContainerRegistryRegistryPolicyApi = {
  AmazonEc2ContainerRegistryV20150921DeleteRegistryPolicy:
    "AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy",
} as const;
export type XAmzTargetAmazonElasticContainerRegistryRegistryPolicyApi =
  | (typeof XAmzTargetAmazonElasticContainerRegistryRegistryPolicyApi)[keyof typeof XAmzTargetAmazonElasticContainerRegistryRegistryPolicyApi]
  | (string & {});

export const xAmzTargetAmazonElasticContainerRegistryRegistryPolicyApiSchema: EnumSchema<XAmzTargetAmazonElasticContainerRegistryRegistryPolicyApi> =
  s.enumOf<XAmzTargetAmazonElasticContainerRegistryRegistryPolicyApi>(
    XAmzTargetAmazonElasticContainerRegistryRegistryPolicyApi,
  );
