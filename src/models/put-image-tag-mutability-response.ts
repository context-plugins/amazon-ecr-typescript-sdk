import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageTagMutabilityExclusionFilterSchema,
  type ImageTagMutabilityExclusionFilter,
} from "./image-tag-mutability-exclusion-filter.js";
import {
  imageTagMutabilityPutImageTagMutabilityResponseSchema,
  type ImageTagMutabilityPutImageTagMutabilityResponse,
} from "./image-tag-mutability-put-image-tag-mutability-response.js";

export type PutImageTagMutabilityResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The repository name associated with the request. */
  repositoryName?: string;
  /** The image tag mutability setting for the repository. */
  imageTagMutability?: ImageTagMutabilityPutImageTagMutabilityResponse;
  /**
   * The list of filters that specify which image tags are excluded from the repository's image tag
   * mutability setting.
   */
  imageTagMutabilityExclusionFilters?: ImageTagMutabilityExclusionFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putImageTagMutabilityResponseSchema: Schema<PutImageTagMutabilityResponse> =
  s.object<PutImageTagMutabilityResponse>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.optional(s.string()),
      imageTagMutability: s.optional(s.lazy(() => imageTagMutabilityPutImageTagMutabilityResponseSchema)),
      imageTagMutabilityExclusionFilters: s.optional(
        s.array(s.lazy(() => imageTagMutabilityExclusionFilterSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
