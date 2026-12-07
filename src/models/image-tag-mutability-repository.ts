import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The tag mutability setting for the repository. */
export const ImageTagMutabilityRepository = {
  Mutable: "MUTABLE",
  Immutable: "IMMUTABLE",
  ImmutableWithExclusion: "IMMUTABLE_WITH_EXCLUSION",
  MutableWithExclusion: "MUTABLE_WITH_EXCLUSION",
} as const;
export type ImageTagMutabilityRepository =
  | (typeof ImageTagMutabilityRepository)[keyof typeof ImageTagMutabilityRepository]
  | (string & {});

export const imageTagMutabilityRepositorySchema: EnumSchema<ImageTagMutabilityRepository> =
  s.enumOf<ImageTagMutabilityRepository>(ImageTagMutabilityRepository);
