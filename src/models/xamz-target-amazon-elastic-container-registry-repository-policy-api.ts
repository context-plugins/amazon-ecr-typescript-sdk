import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApi = {
  AmazonEc2ContainerRegistryV20150921DeleteRepositoryPolicy:
    "AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy",
} as const;
export type XAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApi =
  | (typeof XAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApi)[keyof typeof XAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApi]
  | (string & {});

export const xAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApiSchema: EnumSchema<XAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApi> =
  s.enumOf<XAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApi>(
    XAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApi,
  );
