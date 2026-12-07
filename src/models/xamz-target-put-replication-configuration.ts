import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutReplicationConfiguration = {
  AmazonEc2ContainerRegistryV20150921PutReplicationConfiguration:
    "AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration",
} as const;
export type XAmzTargetPutReplicationConfiguration =
  | (typeof XAmzTargetPutReplicationConfiguration)[keyof typeof XAmzTargetPutReplicationConfiguration]
  | (string & {});

export const xAmzTargetPutReplicationConfigurationSchema: EnumSchema<XAmzTargetPutReplicationConfiguration> =
  s.enumOf<XAmzTargetPutReplicationConfiguration>(XAmzTargetPutReplicationConfiguration);
