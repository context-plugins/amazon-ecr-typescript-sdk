import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutImageScanningConfiguration = {
  AmazonEc2ContainerRegistryV20150921PutImageScanningConfiguration:
    "AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration",
} as const;
export type XAmzTargetPutImageScanningConfiguration =
  | (typeof XAmzTargetPutImageScanningConfiguration)[keyof typeof XAmzTargetPutImageScanningConfiguration]
  | (string & {});

export const xAmzTargetPutImageScanningConfigurationSchema: EnumSchema<XAmzTargetPutImageScanningConfiguration> =
  s.enumOf<XAmzTargetPutImageScanningConfiguration>(XAmzTargetPutImageScanningConfiguration);
