import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAuthorizationToken = {
  AmazonEc2ContainerRegistryV20150921GetAuthorizationToken:
    "AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken",
} as const;
export type XAmzTargetGetAuthorizationToken =
  | (typeof XAmzTargetGetAuthorizationToken)[keyof typeof XAmzTargetGetAuthorizationToken]
  | (string & {});

export const xAmzTargetGetAuthorizationTokenSchema: EnumSchema<XAmzTargetGetAuthorizationToken> =
  s.enumOf<XAmzTargetGetAuthorizationToken>(XAmzTargetGetAuthorizationToken);
