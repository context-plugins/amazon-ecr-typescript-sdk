import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRepositoryCatalogData = {
  SpencerFrontendServiceGetRepositoryCatalogData: "SpencerFrontendService.GetRepositoryCatalogData",
} as const;
export type XAmzTargetGetRepositoryCatalogData =
  | (typeof XAmzTargetGetRepositoryCatalogData)[keyof typeof XAmzTargetGetRepositoryCatalogData]
  | (string & {});

export const xAmzTargetGetRepositoryCatalogDataSchema: EnumSchema<XAmzTargetGetRepositoryCatalogData> =
  s.enumOf<XAmzTargetGetRepositoryCatalogData>(XAmzTargetGetRepositoryCatalogData);
