import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonElasticContainerRegistryOperationsApi = {
  AmazonEc2ContainerRegistryV20150921CompleteLayerUpload:
    "AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload",
} as const;
export type XAmzTargetAmazonElasticContainerRegistryOperationsApi =
  | (typeof XAmzTargetAmazonElasticContainerRegistryOperationsApi)[keyof typeof XAmzTargetAmazonElasticContainerRegistryOperationsApi]
  | (string & {});

export const xAmzTargetAmazonElasticContainerRegistryOperationsApiSchema: EnumSchema<XAmzTargetAmazonElasticContainerRegistryOperationsApi> =
  s.enumOf<XAmzTargetAmazonElasticContainerRegistryOperationsApi>(
    XAmzTargetAmazonElasticContainerRegistryOperationsApi,
  );
