import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutSigningConfiguration = {
  AmazonEc2ContainerRegistryV20150921PutSigningConfiguration:
    "AmazonEC2ContainerRegistry_V20150921.PutSigningConfiguration",
} as const;
export type XAmzTargetPutSigningConfiguration =
  | (typeof XAmzTargetPutSigningConfiguration)[keyof typeof XAmzTargetPutSigningConfiguration]
  | (string & {});

export const xAmzTargetPutSigningConfigurationSchema: EnumSchema<XAmzTargetPutSigningConfiguration> =
  s.enumOf<XAmzTargetPutSigningConfiguration>(XAmzTargetPutSigningConfiguration);
