import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeletePullThroughCacheRule = {
  AmazonEc2ContainerRegistryV20150921DeletePullThroughCacheRule:
    "AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule",
} as const;
export type XAmzTargetDeletePullThroughCacheRule =
  | (typeof XAmzTargetDeletePullThroughCacheRule)[keyof typeof XAmzTargetDeletePullThroughCacheRule]
  | (string & {});

export const xAmzTargetDeletePullThroughCacheRuleSchema: EnumSchema<XAmzTargetDeletePullThroughCacheRule> =
  s.enumOf<XAmzTargetDeletePullThroughCacheRule>(XAmzTargetDeletePullThroughCacheRule);
