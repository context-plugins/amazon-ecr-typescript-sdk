import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateImageStorageClass = {
  AmazonEc2ContainerRegistryV20150921UpdateImageStorageClass:
    "AmazonEC2ContainerRegistry_V20150921.UpdateImageStorageClass",
} as const;
export type XAmzTargetUpdateImageStorageClass =
  | (typeof XAmzTargetUpdateImageStorageClass)[keyof typeof XAmzTargetUpdateImageStorageClass]
  | (string & {});

export const xAmzTargetUpdateImageStorageClassSchema: EnumSchema<XAmzTargetUpdateImageStorageClass> =
  s.enumOf<XAmzTargetUpdateImageStorageClass>(XAmzTargetUpdateImageStorageClass);
