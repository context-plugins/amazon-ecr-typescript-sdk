import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRepositoryCreationTemplates = {
  AmazonEc2ContainerRegistryV20150921DescribeRepositoryCreationTemplates:
    "AmazonEC2ContainerRegistry_V20150921.DescribeRepositoryCreationTemplates",
} as const;
export type XAmzTargetDescribeRepositoryCreationTemplates =
  | (typeof XAmzTargetDescribeRepositoryCreationTemplates)[keyof typeof XAmzTargetDescribeRepositoryCreationTemplates]
  | (string & {});

export const xAmzTargetDescribeRepositoryCreationTemplatesSchema: EnumSchema<XAmzTargetDescribeRepositoryCreationTemplates> =
  s.enumOf<XAmzTargetDescribeRepositoryCreationTemplates>(XAmzTargetDescribeRepositoryCreationTemplates);
