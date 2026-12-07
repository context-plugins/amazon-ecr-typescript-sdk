import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeImageTags = {
  SpencerFrontendServiceDescribeImageTags: "SpencerFrontendService.DescribeImageTags",
} as const;
export type XAmzTargetDescribeImageTags =
  | (typeof XAmzTargetDescribeImageTags)[keyof typeof XAmzTargetDescribeImageTags]
  | (string & {});

export const xAmzTargetDescribeImageTagsSchema: EnumSchema<XAmzTargetDescribeImageTags> =
  s.enumOf<XAmzTargetDescribeImageTags>(XAmzTargetDescribeImageTags);
