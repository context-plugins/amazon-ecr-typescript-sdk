import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetSigningConfiguration = {
  AmazonEc2ContainerRegistryV20150921GetSigningConfiguration:
    "AmazonEC2ContainerRegistry_V20150921.GetSigningConfiguration",
} as const;
export type XAmzTargetGetSigningConfiguration =
  | (typeof XAmzTargetGetSigningConfiguration)[keyof typeof XAmzTargetGetSigningConfiguration]
  | (string & {});

export const xAmzTargetGetSigningConfigurationSchema: EnumSchema<XAmzTargetGetSigningConfiguration> =
  s.enumOf<XAmzTargetGetSigningConfiguration>(XAmzTargetGetSigningConfiguration);
