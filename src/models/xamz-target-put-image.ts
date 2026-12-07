import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutImage = {
  AmazonEc2ContainerRegistryV20150921PutImage: "AmazonEC2ContainerRegistry_V20150921.PutImage",
} as const;
export type XAmzTargetPutImage = (typeof XAmzTargetPutImage)[keyof typeof XAmzTargetPutImage] | (string & {});

export const xAmzTargetPutImageSchema: EnumSchema<XAmzTargetPutImage> =
  s.enumOf<XAmzTargetPutImage>(XAmzTargetPutImage);
