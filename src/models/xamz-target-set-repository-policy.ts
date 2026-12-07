import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetRepositoryPolicy = {
  AmazonEc2ContainerRegistryV20150921SetRepositoryPolicy:
    "AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy",
} as const;
export type XAmzTargetSetRepositoryPolicy =
  | (typeof XAmzTargetSetRepositoryPolicy)[keyof typeof XAmzTargetSetRepositoryPolicy]
  | (string & {});

export const xAmzTargetSetRepositoryPolicySchema: EnumSchema<XAmzTargetSetRepositoryPolicy> =
  s.enumOf<XAmzTargetSetRepositoryPolicy>(XAmzTargetSetRepositoryPolicy);
