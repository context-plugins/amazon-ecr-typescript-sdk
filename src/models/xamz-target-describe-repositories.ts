import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRepositories = {
  AmazonEc2ContainerRegistryV20150921DescribeRepositories:
    "AmazonEC2ContainerRegistry_V20150921.DescribeRepositories",
} as const;
export type XAmzTargetDescribeRepositories =
  | (typeof XAmzTargetDescribeRepositories)[keyof typeof XAmzTargetDescribeRepositories]
  | (string & {});

export const xAmzTargetDescribeRepositoriesSchema: EnumSchema<XAmzTargetDescribeRepositories> =
  s.enumOf<XAmzTargetDescribeRepositories>(XAmzTargetDescribeRepositories);
