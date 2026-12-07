import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApi = {
  AmazonEc2ContainerRegistryV20150921CreateRepositoryCreationTemplate:
    "AmazonEC2ContainerRegistry_V20150921.CreateRepositoryCreationTemplate",
} as const;
export type XAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApi =
  | (typeof XAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApi)[keyof typeof XAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApi]
  | (string & {});

export const xAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApiSchema: EnumSchema<XAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApi> =
  s.enumOf<XAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApi>(
    XAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApi,
  );
