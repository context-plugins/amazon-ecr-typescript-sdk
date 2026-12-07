import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutRegistryCatalogData = {
  SpencerFrontendServicePutRegistryCatalogData: "SpencerFrontendService.PutRegistryCatalogData",
} as const;
export type XAmzTargetPutRegistryCatalogData =
  | (typeof XAmzTargetPutRegistryCatalogData)[keyof typeof XAmzTargetPutRegistryCatalogData]
  | (string & {});

export const xAmzTargetPutRegistryCatalogDataSchema: EnumSchema<XAmzTargetPutRegistryCatalogData> =
  s.enumOf<XAmzTargetPutRegistryCatalogData>(XAmzTargetPutRegistryCatalogData);
