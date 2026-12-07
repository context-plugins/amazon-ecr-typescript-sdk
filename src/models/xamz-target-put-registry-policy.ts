import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutRegistryPolicy = {
  AmazonEc2ContainerRegistryV20150921PutRegistryPolicy:
    "AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy",
} as const;
export type XAmzTargetPutRegistryPolicy =
  | (typeof XAmzTargetPutRegistryPolicy)[keyof typeof XAmzTargetPutRegistryPolicy]
  | (string & {});

export const xAmzTargetPutRegistryPolicySchema: EnumSchema<XAmzTargetPutRegistryPolicy> =
  s.enumOf<XAmzTargetPutRegistryPolicy>(XAmzTargetPutRegistryPolicy);
