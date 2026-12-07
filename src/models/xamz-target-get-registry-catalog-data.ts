import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRegistryCatalogData = {
  SpencerFrontendServiceGetRegistryCatalogData: "SpencerFrontendService.GetRegistryCatalogData",
} as const;
export type XAmzTargetGetRegistryCatalogData =
  | (typeof XAmzTargetGetRegistryCatalogData)[keyof typeof XAmzTargetGetRegistryCatalogData]
  | (string & {});

export const xAmzTargetGetRegistryCatalogDataSchema: EnumSchema<XAmzTargetGetRegistryCatalogData> =
  s.enumOf<XAmzTargetGetRegistryCatalogData>(XAmzTargetGetRegistryCatalogData);
