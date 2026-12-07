import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRegistries = {
  SpencerFrontendServiceDescribeRegistries: "SpencerFrontendService.DescribeRegistries",
} as const;
export type XAmzTargetDescribeRegistries =
  | (typeof XAmzTargetDescribeRegistries)[keyof typeof XAmzTargetDescribeRegistries]
  | (string & {});

export const xAmzTargetDescribeRegistriesSchema: EnumSchema<XAmzTargetDescribeRegistries> =
  s.enumOf<XAmzTargetDescribeRegistries>(XAmzTargetDescribeRegistries);
