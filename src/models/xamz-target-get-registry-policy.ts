import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRegistryPolicy = {
  AmazonEc2ContainerRegistryV20150921GetRegistryPolicy:
    "AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy",
} as const;
export type XAmzTargetGetRegistryPolicy =
  | (typeof XAmzTargetGetRegistryPolicy)[keyof typeof XAmzTargetGetRegistryPolicy]
  | (string & {});

export const xAmzTargetGetRegistryPolicySchema: EnumSchema<XAmzTargetGetRegistryPolicy> =
  s.enumOf<XAmzTargetGetRegistryPolicy>(XAmzTargetGetRegistryPolicy);
