import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeImageSigningStatus = {
  AmazonEc2ContainerRegistryV20150921DescribeImageSigningStatus:
    "AmazonEC2ContainerRegistry_V20150921.DescribeImageSigningStatus",
} as const;
export type XAmzTargetDescribeImageSigningStatus =
  | (typeof XAmzTargetDescribeImageSigningStatus)[keyof typeof XAmzTargetDescribeImageSigningStatus]
  | (string & {});

export const xAmzTargetDescribeImageSigningStatusSchema: EnumSchema<XAmzTargetDescribeImageSigningStatus> =
  s.enumOf<XAmzTargetDescribeImageSigningStatus>(XAmzTargetDescribeImageSigningStatus);
