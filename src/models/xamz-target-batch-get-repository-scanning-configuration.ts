import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchGetRepositoryScanningConfiguration = {
  AmazonEc2ContainerRegistryV20150921BatchGetRepositoryScanningConfiguration:
    "AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration",
} as const;
export type XAmzTargetBatchGetRepositoryScanningConfiguration =
  | (typeof XAmzTargetBatchGetRepositoryScanningConfiguration)[keyof typeof XAmzTargetBatchGetRepositoryScanningConfiguration]
  | (string & {});

export const xAmzTargetBatchGetRepositoryScanningConfigurationSchema: EnumSchema<XAmzTargetBatchGetRepositoryScanningConfiguration> =
  s.enumOf<XAmzTargetBatchGetRepositoryScanningConfiguration>(
    XAmzTargetBatchGetRepositoryScanningConfiguration,
  );
