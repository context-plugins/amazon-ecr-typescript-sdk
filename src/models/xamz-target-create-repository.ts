import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateRepository = {
  AmazonEc2ContainerRegistryV20150921CreateRepository:
    "AmazonEC2ContainerRegistry_V20150921.CreateRepository",
} as const;
export type XAmzTargetCreateRepository =
  | (typeof XAmzTargetCreateRepository)[keyof typeof XAmzTargetCreateRepository]
  | (string & {});

export const xAmzTargetCreateRepositorySchema: EnumSchema<XAmzTargetCreateRepository> =
  s.enumOf<XAmzTargetCreateRepository>(XAmzTargetCreateRepository);
