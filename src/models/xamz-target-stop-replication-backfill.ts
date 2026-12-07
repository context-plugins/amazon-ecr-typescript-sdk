import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopReplicationBackfill = {
  AmazonEc2ContainerRegistryV20150921StopReplicationBackfill:
    "AmazonEC2ContainerRegistry_V20150921.StopReplicationBackfill",
} as const;
export type XAmzTargetStopReplicationBackfill =
  | (typeof XAmzTargetStopReplicationBackfill)[keyof typeof XAmzTargetStopReplicationBackfill]
  | (string & {});

export const xAmzTargetStopReplicationBackfillSchema: EnumSchema<XAmzTargetStopReplicationBackfill> =
  s.enumOf<XAmzTargetStopReplicationBackfill>(XAmzTargetStopReplicationBackfill);
