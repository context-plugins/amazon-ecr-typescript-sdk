import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchCheckLayerAvailability = {
  AmazonEc2ContainerRegistryV20150921BatchCheckLayerAvailability:
    "AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability",
} as const;
export type XAmzTargetBatchCheckLayerAvailability =
  | (typeof XAmzTargetBatchCheckLayerAvailability)[keyof typeof XAmzTargetBatchCheckLayerAvailability]
  | (string & {});

export const xAmzTargetBatchCheckLayerAvailabilitySchema: EnumSchema<XAmzTargetBatchCheckLayerAvailability> =
  s.enumOf<XAmzTargetBatchCheckLayerAvailability>(XAmzTargetBatchCheckLayerAvailability);
