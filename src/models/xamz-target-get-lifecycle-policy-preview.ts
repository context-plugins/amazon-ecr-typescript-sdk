import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLifecyclePolicyPreview = {
  AmazonEc2ContainerRegistryV20150921GetLifecyclePolicyPreview:
    "AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview",
} as const;
export type XAmzTargetGetLifecyclePolicyPreview =
  | (typeof XAmzTargetGetLifecyclePolicyPreview)[keyof typeof XAmzTargetGetLifecyclePolicyPreview]
  | (string & {});

export const xAmzTargetGetLifecyclePolicyPreviewSchema: EnumSchema<XAmzTargetGetLifecyclePolicyPreview> =
  s.enumOf<XAmzTargetGetLifecyclePolicyPreview>(XAmzTargetGetLifecyclePolicyPreview);
