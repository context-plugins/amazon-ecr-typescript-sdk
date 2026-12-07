import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutRepositoryCatalogData = {
  SpencerFrontendServicePutRepositoryCatalogData: "SpencerFrontendService.PutRepositoryCatalogData",
} as const;
export type XAmzTargetPutRepositoryCatalogData =
  | (typeof XAmzTargetPutRepositoryCatalogData)[keyof typeof XAmzTargetPutRepositoryCatalogData]
  | (string & {});

export const xAmzTargetPutRepositoryCatalogDataSchema: EnumSchema<XAmzTargetPutRepositoryCatalogData> =
  s.enumOf<XAmzTargetPutRepositoryCatalogData>(XAmzTargetPutRepositoryCatalogData);
