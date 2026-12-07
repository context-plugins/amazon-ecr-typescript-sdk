import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDownloadUrlForLayer = {
  AmazonEc2ContainerRegistryV20150921GetDownloadUrlForLayer:
    "AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer",
} as const;
export type XAmzTargetGetDownloadUrlForLayer =
  | (typeof XAmzTargetGetDownloadUrlForLayer)[keyof typeof XAmzTargetGetDownloadUrlForLayer]
  | (string & {});

export const xAmzTargetGetDownloadUrlForLayerSchema: EnumSchema<XAmzTargetGetDownloadUrlForLayer> =
  s.enumOf<XAmzTargetGetDownloadUrlForLayer>(XAmzTargetGetDownloadUrlForLayer);
