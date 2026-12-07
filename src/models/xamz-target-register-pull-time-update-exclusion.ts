import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRegisterPullTimeUpdateExclusion = {
  AmazonEc2ContainerRegistryV20150921RegisterPullTimeUpdateExclusion:
    "AmazonEC2ContainerRegistry_V20150921.RegisterPullTimeUpdateExclusion",
} as const;
export type XAmzTargetRegisterPullTimeUpdateExclusion =
  | (typeof XAmzTargetRegisterPullTimeUpdateExclusion)[keyof typeof XAmzTargetRegisterPullTimeUpdateExclusion]
  | (string & {});

export const xAmzTargetRegisterPullTimeUpdateExclusionSchema: EnumSchema<XAmzTargetRegisterPullTimeUpdateExclusion> =
  s.enumOf<XAmzTargetRegisterPullTimeUpdateExclusion>(XAmzTargetRegisterPullTimeUpdateExclusion);
