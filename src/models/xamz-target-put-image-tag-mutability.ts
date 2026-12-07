import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutImageTagMutability = {
  AmazonEc2ContainerRegistryV20150921PutImageTagMutability:
    "AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability",
} as const;
export type XAmzTargetPutImageTagMutability =
  | (typeof XAmzTargetPutImageTagMutability)[keyof typeof XAmzTargetPutImageTagMutability]
  | (string & {});

export const xAmzTargetPutImageTagMutabilitySchema: EnumSchema<XAmzTargetPutImageTagMutability> =
  s.enumOf<XAmzTargetPutImageTagMutability>(XAmzTargetPutImageTagMutability);
