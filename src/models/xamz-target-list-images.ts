import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListImages = {
  AmazonEc2ContainerRegistryV20150921ListImages: "AmazonEC2ContainerRegistry_V20150921.ListImages",
} as const;
export type XAmzTargetListImages =
  | (typeof XAmzTargetListImages)[keyof typeof XAmzTargetListImages]
  | (string & {});

export const xAmzTargetListImagesSchema: EnumSchema<XAmzTargetListImages> =
  s.enumOf<XAmzTargetListImages>(XAmzTargetListImages);
