import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRepositoryPolicy = {
  AmazonEc2ContainerRegistryV20150921GetRepositoryPolicy:
    "AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy",
} as const;
export type XAmzTargetGetRepositoryPolicy =
  | (typeof XAmzTargetGetRepositoryPolicy)[keyof typeof XAmzTargetGetRepositoryPolicy]
  | (string & {});

export const xAmzTargetGetRepositoryPolicySchema: EnumSchema<XAmzTargetGetRepositoryPolicy> =
  s.enumOf<XAmzTargetGetRepositoryPolicy>(XAmzTargetGetRepositoryPolicy);
