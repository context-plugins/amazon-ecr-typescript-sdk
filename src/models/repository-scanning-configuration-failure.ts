import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failureCodeRepositoryScanningConfigurationFailureSchema,
  type FailureCodeRepositoryScanningConfigurationFailure,
} from "./failure-code-repository-scanning-configuration-failure.js";

export type RepositoryScanningConfigurationFailure = {
  /** The name of the repository. */
  repositoryName?: string;
  /** The failure code. */
  failureCode?: FailureCodeRepositoryScanningConfigurationFailure;
  /** The reason for the failure. */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repositoryScanningConfigurationFailureSchema: Schema<RepositoryScanningConfigurationFailure> =
  s.object<RepositoryScanningConfigurationFailure>(
    {
      repositoryName: s.optional(s.string()),
      failureCode: s.optional(s.lazy(() => failureCodeRepositoryScanningConfigurationFailureSchema)),
      failureReason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
