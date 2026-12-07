import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scanFrequencySchema, type ScanFrequency } from "./scan-frequency.js";
import {
  scanningRepositoryFilterSchema,
  type ScanningRepositoryFilter,
} from "./scanning-repository-filter.js";

export type RepositoryScanningConfiguration = {
  /** The ARN of the repository. */
  repositoryArn?: string;
  /** The name of the repository. */
  repositoryName?: string;
  /** Whether or not scan on push is configured for the repository. */
  scanOnPush?: boolean;
  /** The scan frequency for the repository. */
  scanFrequency?: ScanFrequency;
  /** The scan filters applied to the repository. */
  appliedScanFilters?: ScanningRepositoryFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repositoryScanningConfigurationSchema: Schema<RepositoryScanningConfiguration> =
  s.object<RepositoryScanningConfiguration>(
    {
      repositoryArn: s.optional(s.string()),
      repositoryName: s.optional(s.string()),
      scanOnPush: s.optional(s.boolean()),
      scanFrequency: s.optional(s.lazy(() => scanFrequencySchema)),
      appliedScanFilters: s.optional(s.array(s.lazy(() => scanningRepositoryFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
