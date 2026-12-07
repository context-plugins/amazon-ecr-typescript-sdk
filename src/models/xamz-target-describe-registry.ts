import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRegistry = {
  AmazonEc2ContainerRegistryV20150921DescribeRegistry:
    "AmazonEC2ContainerRegistry_V20150921.DescribeRegistry",
} as const;
export type XAmzTargetDescribeRegistry =
  | (typeof XAmzTargetDescribeRegistry)[keyof typeof XAmzTargetDescribeRegistry]
  | (string & {});

export const xAmzTargetDescribeRegistrySchema: EnumSchema<XAmzTargetDescribeRegistry> =
  s.enumOf<XAmzTargetDescribeRegistry>(XAmzTargetDescribeRegistry);
