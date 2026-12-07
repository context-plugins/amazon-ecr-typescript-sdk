import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartImageScan = {
  AmazonEc2ContainerRegistryV20150921StartImageScan: "AmazonEC2ContainerRegistry_V20150921.StartImageScan",
} as const;
export type XAmzTargetStartImageScan =
  | (typeof XAmzTargetStartImageScan)[keyof typeof XAmzTargetStartImageScan]
  | (string & {});

export const xAmzTargetStartImageScanSchema: EnumSchema<XAmzTargetStartImageScan> =
  s.enumOf<XAmzTargetStartImageScan>(XAmzTargetStartImageScan);
