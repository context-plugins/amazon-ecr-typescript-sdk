import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetInitiateLayerUpload = {
  AmazonEc2ContainerRegistryV20150921InitiateLayerUpload:
    "AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload",
} as const;
export type XAmzTargetInitiateLayerUpload =
  | (typeof XAmzTargetInitiateLayerUpload)[keyof typeof XAmzTargetInitiateLayerUpload]
  | (string & {});

export const xAmzTargetInitiateLayerUploadSchema: EnumSchema<XAmzTargetInitiateLayerUpload> =
  s.enumOf<XAmzTargetInitiateLayerUpload>(XAmzTargetInitiateLayerUpload);
