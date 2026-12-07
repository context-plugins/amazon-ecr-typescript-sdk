import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRepositoryCatalogDataRequest = {
  /**
   * The Amazon Web Services account ID that's associated with the registry that contains the
   * repositories to be described. If you do not specify a registry, the default public registry is
   * assumed.
   */
  registryId?: string;
  /** The name of the repository to retrieve the catalog metadata for. */
  repositoryName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRepositoryCatalogDataRequestSchema: Schema<GetRepositoryCatalogDataRequest> =
  s.object<GetRepositoryCatalogDataRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
    },
    { additionalProperties: s.json() },
  );
