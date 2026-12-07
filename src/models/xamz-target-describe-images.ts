import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeImages = {
  AmazonEc2ContainerRegistryV20150921DescribeImages: "AmazonEC2ContainerRegistry_V20150921.DescribeImages",
} as const;
export type XAmzTargetDescribeImages =
  | (typeof XAmzTargetDescribeImages)[keyof typeof XAmzTargetDescribeImages]
  | (string & {});

export const xAmzTargetDescribeImagesSchema: EnumSchema<XAmzTargetDescribeImages> =
  s.enumOf<XAmzTargetDescribeImages>(XAmzTargetDescribeImages);
