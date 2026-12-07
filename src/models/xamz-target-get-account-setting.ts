import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAccountSetting = {
  AmazonEc2ContainerRegistryV20150921GetAccountSetting:
    "AmazonEC2ContainerRegistry_V20150921.GetAccountSetting",
} as const;
export type XAmzTargetGetAccountSetting =
  | (typeof XAmzTargetGetAccountSetting)[keyof typeof XAmzTargetGetAccountSetting]
  | (string & {});

export const xAmzTargetGetAccountSettingSchema: EnumSchema<XAmzTargetGetAccountSetting> =
  s.enumOf<XAmzTargetGetAccountSetting>(XAmzTargetGetAccountSetting);
