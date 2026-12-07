import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeReplicationBackfillResults = {
  AmazonEc2ContainerRegistryV20150921DescribeReplicationBackfillResults:
    "AmazonEC2ContainerRegistry_V20150921.DescribeReplicationBackfillResults",
} as const;
export type XAmzTargetDescribeReplicationBackfillResults =
  | (typeof XAmzTargetDescribeReplicationBackfillResults)[keyof typeof XAmzTargetDescribeReplicationBackfillResults]
  | (string & {});

export const xAmzTargetDescribeReplicationBackfillResultsSchema: EnumSchema<XAmzTargetDescribeReplicationBackfillResults> =
  s.enumOf<XAmzTargetDescribeReplicationBackfillResults>(XAmzTargetDescribeReplicationBackfillResults);
