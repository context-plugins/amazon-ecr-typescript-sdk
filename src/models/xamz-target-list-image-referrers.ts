import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListImageReferrers = {
  AmazonEc2ContainerRegistryV20150921ListImageReferrers:
    "AmazonEC2ContainerRegistry_V20150921.ListImageReferrers",
} as const;
export type XAmzTargetListImageReferrers =
  | (typeof XAmzTargetListImageReferrers)[keyof typeof XAmzTargetListImageReferrers]
  | (string & {});

export const xAmzTargetListImageReferrersSchema: EnumSchema<XAmzTargetListImageReferrers> =
  s.enumOf<XAmzTargetListImageReferrers>(XAmzTargetListImageReferrers);
