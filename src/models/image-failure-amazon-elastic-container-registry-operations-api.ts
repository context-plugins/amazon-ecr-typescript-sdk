import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureCodeImageFailureSchema, type FailureCodeImageFailure } from "./failure-code-image-failure.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";

export type ImageFailureAmazonElasticContainerRegistryOperationsApi = {
  imageId?: ImageIdentifier;
  /** The code associated with the failure. */
  failureCode?: FailureCodeImageFailure;
  /** The reason for the failure. */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageFailureAmazonElasticContainerRegistryOperationsApiSchema: Schema<ImageFailureAmazonElasticContainerRegistryOperationsApi> =
  s.object<ImageFailureAmazonElasticContainerRegistryOperationsApi>(
    {
      imageId: s.optional(s.lazy(() => imageIdentifierSchema)),
      failureCode: s.optional(s.lazy(() => failureCodeImageFailureSchema)),
      failureReason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
