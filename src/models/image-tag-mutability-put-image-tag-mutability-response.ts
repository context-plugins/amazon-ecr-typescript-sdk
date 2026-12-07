import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The image tag mutability setting for the repository. */
export const ImageTagMutabilityPutImageTagMutabilityResponse = {
  Mutable: "MUTABLE",
  Immutable: "IMMUTABLE",
  ImmutableWithExclusion: "IMMUTABLE_WITH_EXCLUSION",
  MutableWithExclusion: "MUTABLE_WITH_EXCLUSION",
} as const;
export type ImageTagMutabilityPutImageTagMutabilityResponse =
  | (typeof ImageTagMutabilityPutImageTagMutabilityResponse)[keyof typeof ImageTagMutabilityPutImageTagMutabilityResponse]
  | (string & {});

export const imageTagMutabilityPutImageTagMutabilityResponseSchema: EnumSchema<ImageTagMutabilityPutImageTagMutabilityResponse> =
  s.enumOf<ImageTagMutabilityPutImageTagMutabilityResponse>(ImageTagMutabilityPutImageTagMutabilityResponse);
