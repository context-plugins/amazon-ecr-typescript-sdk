import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutLifecyclePolicy = {
  AmazonEc2ContainerRegistryV20150921PutLifecyclePolicy:
    "AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy",
} as const;
export type XAmzTargetPutLifecyclePolicy =
  | (typeof XAmzTargetPutLifecyclePolicy)[keyof typeof XAmzTargetPutLifecyclePolicy]
  | (string & {});

export const xAmzTargetPutLifecyclePolicySchema: EnumSchema<XAmzTargetPutLifecyclePolicy> =
  s.enumOf<XAmzTargetPutLifecyclePolicy>(XAmzTargetPutLifecyclePolicy);
