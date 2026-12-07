import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The failure code associated with the failure. */
export const FailureCodeAmazonElasticContainerRegistryOperationsApi = {
  InvalidLayerDigest: "InvalidLayerDigest",
  MissingLayerDigest: "MissingLayerDigest",
} as const;
export type FailureCodeAmazonElasticContainerRegistryOperationsApi =
  | (typeof FailureCodeAmazonElasticContainerRegistryOperationsApi)[keyof typeof FailureCodeAmazonElasticContainerRegistryOperationsApi]
  | (string & {});

export const failureCodeAmazonElasticContainerRegistryOperationsApiSchema: EnumSchema<FailureCodeAmazonElasticContainerRegistryOperationsApi> =
  s.enumOf<FailureCodeAmazonElasticContainerRegistryOperationsApi>(
    FailureCodeAmazonElasticContainerRegistryOperationsApi,
  );
