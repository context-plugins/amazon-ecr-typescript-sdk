import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failureCodeAmazonElasticContainerRegistryOperationsApiSchema,
  type FailureCodeAmazonElasticContainerRegistryOperationsApi,
} from "./failure-code-amazon-elastic-container-registry-operations-api.js";

export type LayerFailure = {
  /** The layer digest associated with the failure. */
  layerDigest?: string;
  /** The failure code associated with the failure. */
  failureCode?: FailureCodeAmazonElasticContainerRegistryOperationsApi;
  /** The reason for the failure. */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const layerFailureSchema: Schema<LayerFailure> = s.object<LayerFailure>(
  {
    layerDigest: s.optional(s.string()),
    failureCode: s.optional(s.lazy(() => failureCodeAmazonElasticContainerRegistryOperationsApiSchema)),
    failureReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
