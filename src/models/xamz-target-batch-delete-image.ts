import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchDeleteImage = {
  AmazonEc2ContainerRegistryV20150921BatchDeleteImage:
    "AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage",
} as const;
export type XAmzTargetBatchDeleteImage =
  | (typeof XAmzTargetBatchDeleteImage)[keyof typeof XAmzTargetBatchDeleteImage]
  | (string & {});

export const xAmzTargetBatchDeleteImageSchema: EnumSchema<XAmzTargetBatchDeleteImage> =
  s.enumOf<XAmzTargetBatchDeleteImage>(XAmzTargetBatchDeleteImage);
