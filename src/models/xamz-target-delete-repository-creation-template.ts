import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteRepositoryCreationTemplate = {
  AmazonEc2ContainerRegistryV20150921DeleteRepositoryCreationTemplate:
    "AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryCreationTemplate",
} as const;
export type XAmzTargetDeleteRepositoryCreationTemplate =
  | (typeof XAmzTargetDeleteRepositoryCreationTemplate)[keyof typeof XAmzTargetDeleteRepositoryCreationTemplate]
  | (string & {});

export const xAmzTargetDeleteRepositoryCreationTemplateSchema: EnumSchema<XAmzTargetDeleteRepositoryCreationTemplate> =
  s.enumOf<XAmzTargetDeleteRepositoryCreationTemplate>(XAmzTargetDeleteRepositoryCreationTemplate);
