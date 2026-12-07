import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutAccountSetting = {
  AmazonEc2ContainerRegistryV20150921PutAccountSetting:
    "AmazonEC2ContainerRegistry_V20150921.PutAccountSetting",
} as const;
export type XAmzTargetPutAccountSetting =
  | (typeof XAmzTargetPutAccountSetting)[keyof typeof XAmzTargetPutAccountSetting]
  | (string & {});

export const xAmzTargetPutAccountSettingSchema: EnumSchema<XAmzTargetPutAccountSetting> =
  s.enumOf<XAmzTargetPutAccountSetting>(XAmzTargetPutAccountSetting);
