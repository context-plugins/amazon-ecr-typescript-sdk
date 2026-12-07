import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonElasticContainerRegistrySigningConfigurationApi = {
  AmazonEc2ContainerRegistryV20150921DeleteSigningConfiguration:
    "AmazonEC2ContainerRegistry_V20150921.DeleteSigningConfiguration",
} as const;
export type XAmzTargetAmazonElasticContainerRegistrySigningConfigurationApi =
  | (typeof XAmzTargetAmazonElasticContainerRegistrySigningConfigurationApi)[keyof typeof XAmzTargetAmazonElasticContainerRegistrySigningConfigurationApi]
  | (string & {});

export const xAmzTargetAmazonElasticContainerRegistrySigningConfigurationApiSchema: EnumSchema<XAmzTargetAmazonElasticContainerRegistrySigningConfigurationApi> =
  s.enumOf<XAmzTargetAmazonElasticContainerRegistrySigningConfigurationApi>(
    XAmzTargetAmazonElasticContainerRegistrySigningConfigurationApi,
  );
