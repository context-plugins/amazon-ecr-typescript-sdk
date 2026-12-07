import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageTagMutabilityAmazonElasticContainerRegistryOperationsApiSchema,
  type ImageTagMutabilityAmazonElasticContainerRegistryOperationsApi,
} from "./image-tag-mutability-amazon-elastic-container-registry-operations-api.js";
import {
  imageTagMutabilityExclusionFilterSchema,
  type ImageTagMutabilityExclusionFilter,
} from "./image-tag-mutability-exclusion-filter.js";

export type PutImageTagMutabilityRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the repository in
   * which to update the image tag mutability settings. If you do not specify a registry, the
   * default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository in which to update the image tag mutability settings. */
  repositoryName: string;
  /**
   * The tag mutability setting for the repository. If MUTABLE is specified, image tags can be
   * overwritten. If IMMUTABLE is specified, all image tags within the repository will be immutable
   * which will prevent them from being overwritten.
   */
  imageTagMutability: ImageTagMutabilityAmazonElasticContainerRegistryOperationsApi;
  /**
   * A list of filters that specify which image tags should be excluded from the image tag
   * mutability setting being applied.
   */
  imageTagMutabilityExclusionFilters?: ImageTagMutabilityExclusionFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putImageTagMutabilityRequestSchema: Schema<PutImageTagMutabilityRequest> =
  s.object<PutImageTagMutabilityRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      imageTagMutability: imageTagMutabilityAmazonElasticContainerRegistryOperationsApiSchema,
      imageTagMutabilityExclusionFilters: s.optional(
        s.array(s.lazy(() => imageTagMutabilityExclusionFilterSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
