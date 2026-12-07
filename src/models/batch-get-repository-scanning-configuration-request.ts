import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetRepositoryScanningConfigurationRequest = {
  /** One or more repository names to get the scanning configuration for. */
  repositoryNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetRepositoryScanningConfigurationRequestSchema: Schema<BatchGetRepositoryScanningConfigurationRequest> =
  s.object<BatchGetRepositoryScanningConfigurationRequest>(
    {
      repositoryNames: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
