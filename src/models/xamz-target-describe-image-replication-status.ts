import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeImageReplicationStatus = {
  AmazonEc2ContainerRegistryV20150921DescribeImageReplicationStatus:
    "AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus",
} as const;
export type XAmzTargetDescribeImageReplicationStatus =
  | (typeof XAmzTargetDescribeImageReplicationStatus)[keyof typeof XAmzTargetDescribeImageReplicationStatus]
  | (string & {});

export const xAmzTargetDescribeImageReplicationStatusSchema: EnumSchema<XAmzTargetDescribeImageReplicationStatus> =
  s.enumOf<XAmzTargetDescribeImageReplicationStatus>(XAmzTargetDescribeImageReplicationStatus);
