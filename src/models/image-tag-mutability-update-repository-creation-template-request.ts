import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Updates the tag mutability setting for the repository. If this parameter is omitted, the default
 * setting of MUTABLE will be used which will allow image tags to be overwritten. If IMMUTABLE is
 * specified, all image tags within the repository will be immutable which will prevent them from
 * being overwritten.
 */
export const ImageTagMutabilityUpdateRepositoryCreationTemplateRequest = {
  Mutable: "MUTABLE",
  Immutable: "IMMUTABLE",
  ImmutableWithExclusion: "IMMUTABLE_WITH_EXCLUSION",
  MutableWithExclusion: "MUTABLE_WITH_EXCLUSION",
} as const;
export type ImageTagMutabilityUpdateRepositoryCreationTemplateRequest =
  | (typeof ImageTagMutabilityUpdateRepositoryCreationTemplateRequest)[keyof typeof ImageTagMutabilityUpdateRepositoryCreationTemplateRequest]
  | (string & {});

export const imageTagMutabilityUpdateRepositoryCreationTemplateRequestSchema: EnumSchema<ImageTagMutabilityUpdateRepositoryCreationTemplateRequest> =
  s.enumOf<ImageTagMutabilityUpdateRepositoryCreationTemplateRequest>(
    ImageTagMutabilityUpdateRepositoryCreationTemplateRequest,
  );
