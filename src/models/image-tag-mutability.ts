import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tag mutability setting for the repository. If this parameter is omitted, the default setting
 * of MUTABLE will be used which will allow image tags to be overwritten. If IMMUTABLE is specified,
 * all image tags within the repository will be immutable which will prevent them from being
 * overwritten.
 */
export const ImageTagMutability = {
  Mutable: "MUTABLE",
  Immutable: "IMMUTABLE",
  ImmutableWithExclusion: "IMMUTABLE_WITH_EXCLUSION",
  MutableWithExclusion: "MUTABLE_WITH_EXCLUSION",
} as const;
export type ImageTagMutability = (typeof ImageTagMutability)[keyof typeof ImageTagMutability] | (string & {});

export const imageTagMutabilitySchema: EnumSchema<ImageTagMutability> =
  s.enumOf<ImageTagMutability>(ImageTagMutability);
