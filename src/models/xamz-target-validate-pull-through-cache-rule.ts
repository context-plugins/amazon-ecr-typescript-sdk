import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetValidatePullThroughCacheRule = {
  AmazonEc2ContainerRegistryV20150921ValidatePullThroughCacheRule:
    "AmazonEC2ContainerRegistry_V20150921.ValidatePullThroughCacheRule",
} as const;
export type XAmzTargetValidatePullThroughCacheRule =
  | (typeof XAmzTargetValidatePullThroughCacheRule)[keyof typeof XAmzTargetValidatePullThroughCacheRule]
  | (string & {});

export const xAmzTargetValidatePullThroughCacheRuleSchema: EnumSchema<XAmzTargetValidatePullThroughCacheRule> =
  s.enumOf<XAmzTargetValidatePullThroughCacheRule>(XAmzTargetValidatePullThroughCacheRule);
