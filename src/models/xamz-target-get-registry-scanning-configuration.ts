import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRegistryScanningConfiguration = {
  AmazonEc2ContainerRegistryV20150921GetRegistryScanningConfiguration:
    "AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration",
} as const;
export type XAmzTargetGetRegistryScanningConfiguration =
  | (typeof XAmzTargetGetRegistryScanningConfiguration)[keyof typeof XAmzTargetGetRegistryScanningConfiguration]
  | (string & {});

export const xAmzTargetGetRegistryScanningConfigurationSchema: EnumSchema<XAmzTargetGetRegistryScanningConfiguration> =
  s.enumOf<XAmzTargetGetRegistryScanningConfiguration>(XAmzTargetGetRegistryScanningConfiguration);
