import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUploadLayerPart = {
  AmazonEc2ContainerRegistryV20150921UploadLayerPart: "AmazonEC2ContainerRegistry_V20150921.UploadLayerPart",
} as const;
export type XAmzTargetUploadLayerPart =
  | (typeof XAmzTargetUploadLayerPart)[keyof typeof XAmzTargetUploadLayerPart]
  | (string & {});

export const xAmzTargetUploadLayerPartSchema: EnumSchema<XAmzTargetUploadLayerPart> =
  s.enumOf<XAmzTargetUploadLayerPart>(XAmzTargetUploadLayerPart);
