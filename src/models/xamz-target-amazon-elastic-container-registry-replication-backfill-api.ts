import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonElasticContainerRegistryReplicationBackfillApi = {
  AmazonEc2ContainerRegistryV20150921ListReplicationBackfills:
    "AmazonEC2ContainerRegistry_V20150921.ListReplicationBackfills",
} as const;
export type XAmzTargetAmazonElasticContainerRegistryReplicationBackfillApi =
  | (typeof XAmzTargetAmazonElasticContainerRegistryReplicationBackfillApi)[keyof typeof XAmzTargetAmazonElasticContainerRegistryReplicationBackfillApi]
  | (string & {});

export const xAmzTargetAmazonElasticContainerRegistryReplicationBackfillApiSchema: EnumSchema<XAmzTargetAmazonElasticContainerRegistryReplicationBackfillApi> =
  s.enumOf<XAmzTargetAmazonElasticContainerRegistryReplicationBackfillApi>(
    XAmzTargetAmazonElasticContainerRegistryReplicationBackfillApi,
  );
