import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  repositoryScanningConfigurationFailureSchema,
  type RepositoryScanningConfigurationFailure,
} from "./repository-scanning-configuration-failure.js";
import {
  repositoryScanningConfigurationSchema,
  type RepositoryScanningConfiguration,
} from "./repository-scanning-configuration.js";

export type BatchGetRepositoryScanningConfigurationResponse = {
  /** The scanning configuration for the requested repositories. */
  scanningConfigurations?: RepositoryScanningConfiguration[];
  /** Any failures associated with the call. */
  failures?: RepositoryScanningConfigurationFailure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetRepositoryScanningConfigurationResponseSchema: Schema<BatchGetRepositoryScanningConfigurationResponse> =
  s.object<BatchGetRepositoryScanningConfigurationResponse>(
    {
      scanningConfigurations: s.optional(s.array(s.lazy(() => repositoryScanningConfigurationSchema))),
      failures: s.optional(s.array(s.lazy(() => repositoryScanningConfigurationFailureSchema))),
    },
    { additionalProperties: s.json() },
  );
