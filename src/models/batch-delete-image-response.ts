import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageFailureAmazonElasticContainerRegistryOperationsApiSchema,
  type ImageFailureAmazonElasticContainerRegistryOperationsApi,
} from "./image-failure-amazon-elastic-container-registry-operations-api.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";

export type BatchDeleteImageResponse = {
  /** The image IDs of the deleted images. */
  imageIds?: ImageIdentifier[];
  /** Any failures associated with the call. */
  failures?: ImageFailureAmazonElasticContainerRegistryOperationsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteImageResponseSchema: Schema<BatchDeleteImageResponse> =
  s.object<BatchDeleteImageResponse>(
    {
      imageIds: s.optional(s.array(s.lazy(() => imageIdentifierSchema))),
      failures: s.optional(
        s.array(s.lazy(() => imageFailureAmazonElasticContainerRegistryOperationsApiSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
