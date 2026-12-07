import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribePullThroughCacheRules = {
  AmazonEc2ContainerRegistryV20150921DescribePullThroughCacheRules:
    "AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules",
} as const;
export type XAmzTargetDescribePullThroughCacheRules =
  | (typeof XAmzTargetDescribePullThroughCacheRules)[keyof typeof XAmzTargetDescribePullThroughCacheRules]
  | (string & {});

export const xAmzTargetDescribePullThroughCacheRulesSchema: EnumSchema<XAmzTargetDescribePullThroughCacheRules> =
  s.enumOf<XAmzTargetDescribePullThroughCacheRules>(XAmzTargetDescribePullThroughCacheRules);
