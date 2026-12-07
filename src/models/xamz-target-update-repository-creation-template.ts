import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateRepositoryCreationTemplate = {
  AmazonEc2ContainerRegistryV20150921UpdateRepositoryCreationTemplate:
    "AmazonEC2ContainerRegistry_V20150921.UpdateRepositoryCreationTemplate",
} as const;
export type XAmzTargetUpdateRepositoryCreationTemplate =
  | (typeof XAmzTargetUpdateRepositoryCreationTemplate)[keyof typeof XAmzTargetUpdateRepositoryCreationTemplate]
  | (string & {});

export const xAmzTargetUpdateRepositoryCreationTemplateSchema: EnumSchema<XAmzTargetUpdateRepositoryCreationTemplate> =
  s.enumOf<XAmzTargetUpdateRepositoryCreationTemplate>(XAmzTargetUpdateRepositoryCreationTemplate);
