import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutRegistryScanningConfiguration = {
  AmazonEc2ContainerRegistryV20150921PutRegistryScanningConfiguration:
    "AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration",
} as const;
export type XAmzTargetPutRegistryScanningConfiguration =
  | (typeof XAmzTargetPutRegistryScanningConfiguration)[keyof typeof XAmzTargetPutRegistryScanningConfiguration]
  | (string & {});

export const xAmzTargetPutRegistryScanningConfigurationSchema: EnumSchema<XAmzTargetPutRegistryScanningConfiguration> =
  s.enumOf<XAmzTargetPutRegistryScanningConfiguration>(XAmzTargetPutRegistryScanningConfiguration);
