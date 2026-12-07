import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteRepository = {
  AmazonEc2ContainerRegistryV20150921DeleteRepository:
    "AmazonEC2ContainerRegistry_V20150921.DeleteRepository",
} as const;
export type XAmzTargetDeleteRepository =
  | (typeof XAmzTargetDeleteRepository)[keyof typeof XAmzTargetDeleteRepository]
  | (string & {});

export const xAmzTargetDeleteRepositorySchema: EnumSchema<XAmzTargetDeleteRepository> =
  s.enumOf<XAmzTargetDeleteRepository>(XAmzTargetDeleteRepository);
