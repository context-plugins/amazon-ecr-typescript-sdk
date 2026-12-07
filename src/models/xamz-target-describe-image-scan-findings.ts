import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeImageScanFindings = {
  AmazonEc2ContainerRegistryV20150921DescribeImageScanFindings:
    "AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings",
} as const;
export type XAmzTargetDescribeImageScanFindings =
  | (typeof XAmzTargetDescribeImageScanFindings)[keyof typeof XAmzTargetDescribeImageScanFindings]
  | (string & {});

export const xAmzTargetDescribeImageScanFindingsSchema: EnumSchema<XAmzTargetDescribeImageScanFindings> =
  s.enumOf<XAmzTargetDescribeImageScanFindings>(XAmzTargetDescribeImageScanFindings);
