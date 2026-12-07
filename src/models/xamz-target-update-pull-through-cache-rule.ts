import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdatePullThroughCacheRule = {
  AmazonEc2ContainerRegistryV20150921UpdatePullThroughCacheRule:
    "AmazonEC2ContainerRegistry_V20150921.UpdatePullThroughCacheRule",
} as const;
export type XAmzTargetUpdatePullThroughCacheRule =
  | (typeof XAmzTargetUpdatePullThroughCacheRule)[keyof typeof XAmzTargetUpdatePullThroughCacheRule]
  | (string & {});

export const xAmzTargetUpdatePullThroughCacheRuleSchema: EnumSchema<XAmzTargetUpdatePullThroughCacheRule> =
  s.enumOf<XAmzTargetUpdatePullThroughCacheRule>(XAmzTargetUpdatePullThroughCacheRule);
