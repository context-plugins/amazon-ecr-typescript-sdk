import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLifecyclePolicy = {
  AmazonEc2ContainerRegistryV20150921GetLifecyclePolicy:
    "AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy",
} as const;
export type XAmzTargetGetLifecyclePolicy =
  | (typeof XAmzTargetGetLifecyclePolicy)[keyof typeof XAmzTargetGetLifecyclePolicy]
  | (string & {});

export const xAmzTargetGetLifecyclePolicySchema: EnumSchema<XAmzTargetGetLifecyclePolicy> =
  s.enumOf<XAmzTargetGetLifecyclePolicy>(XAmzTargetGetLifecyclePolicy);
