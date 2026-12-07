import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartReplicationBackfill = {
  AmazonEc2ContainerRegistryV20150921StartReplicationBackfill:
    "AmazonEC2ContainerRegistry_V20150921.StartReplicationBackfill",
} as const;
export type XAmzTargetStartReplicationBackfill =
  | (typeof XAmzTargetStartReplicationBackfill)[keyof typeof XAmzTargetStartReplicationBackfill]
  | (string & {});

export const xAmzTargetStartReplicationBackfillSchema: EnumSchema<XAmzTargetStartReplicationBackfill> =
  s.enumOf<XAmzTargetStartReplicationBackfill>(XAmzTargetStartReplicationBackfill);
