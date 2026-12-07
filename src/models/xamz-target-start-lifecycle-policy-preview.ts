import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartLifecyclePolicyPreview = {
  AmazonEc2ContainerRegistryV20150921StartLifecyclePolicyPreview:
    "AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview",
} as const;
export type XAmzTargetStartLifecyclePolicyPreview =
  | (typeof XAmzTargetStartLifecyclePolicyPreview)[keyof typeof XAmzTargetStartLifecyclePolicyPreview]
  | (string & {});

export const xAmzTargetStartLifecyclePolicyPreviewSchema: EnumSchema<XAmzTargetStartLifecyclePolicyPreview> =
  s.enumOf<XAmzTargetStartLifecyclePolicyPreview>(XAmzTargetStartLifecyclePolicyPreview);
