import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tag mutability setting for the repository. If MUTABLE is specified, image tags can be
 * overwritten. If IMMUTABLE is specified, all image tags within the repository will be immutable
 * which will prevent them from being overwritten.
 */
export const ImageTagMutabilityAmazonElasticContainerRegistryOperationsApi = {
  Mutable: "MUTABLE",
  Immutable: "IMMUTABLE",
  ImmutableWithExclusion: "IMMUTABLE_WITH_EXCLUSION",
  MutableWithExclusion: "MUTABLE_WITH_EXCLUSION",
} as const;
export type ImageTagMutabilityAmazonElasticContainerRegistryOperationsApi =
  | (typeof ImageTagMutabilityAmazonElasticContainerRegistryOperationsApi)[keyof typeof ImageTagMutabilityAmazonElasticContainerRegistryOperationsApi]
  | (string & {});

export const imageTagMutabilityAmazonElasticContainerRegistryOperationsApiSchema: EnumSchema<ImageTagMutabilityAmazonElasticContainerRegistryOperationsApi> =
  s.enumOf<ImageTagMutabilityAmazonElasticContainerRegistryOperationsApi>(
    ImageTagMutabilityAmazonElasticContainerRegistryOperationsApi,
  );
