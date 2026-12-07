import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPullTimeUpdateExclusions = {
  AmazonEc2ContainerRegistryV20150921ListPullTimeUpdateExclusions:
    "AmazonEC2ContainerRegistry_V20150921.ListPullTimeUpdateExclusions",
} as const;
export type XAmzTargetListPullTimeUpdateExclusions =
  | (typeof XAmzTargetListPullTimeUpdateExclusions)[keyof typeof XAmzTargetListPullTimeUpdateExclusions]
  | (string & {});

export const xAmzTargetListPullTimeUpdateExclusionsSchema: EnumSchema<XAmzTargetListPullTimeUpdateExclusions> =
  s.enumOf<XAmzTargetListPullTimeUpdateExclusions>(XAmzTargetListPullTimeUpdateExclusions);
