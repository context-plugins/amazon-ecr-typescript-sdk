import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRepositoryRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the repository to
   * delete. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository to delete. */
  repositoryName: string;
  /**
   * If true, deleting the repository force deletes the contents of the repository. If false, the
   * repository must be empty before attempting to delete it.
   */
  force?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRepositoryRequestSchema: Schema<DeleteRepositoryRequest> =
  s.object<DeleteRepositoryRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      force: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
