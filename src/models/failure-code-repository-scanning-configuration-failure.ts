import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The failure code. */
export const FailureCodeRepositoryScanningConfigurationFailure = {
  RepositoryNotFound: "REPOSITORY_NOT_FOUND",
} as const;
export type FailureCodeRepositoryScanningConfigurationFailure =
  | (typeof FailureCodeRepositoryScanningConfigurationFailure)[keyof typeof FailureCodeRepositoryScanningConfigurationFailure]
  | (string & {});

export const failureCodeRepositoryScanningConfigurationFailureSchema: EnumSchema<FailureCodeRepositoryScanningConfigurationFailure> =
  s.enumOf<FailureCodeRepositoryScanningConfigurationFailure>(
    FailureCodeRepositoryScanningConfigurationFailure,
  );
