import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  repositoryCatalogDataInputSchema,
  type RepositoryCatalogDataInput,
} from "./repository-catalog-data-input.js";

export type PutRepositoryCatalogDataRequest = {
  /**
   * The Amazon Web Services account ID that's associated with the public registry the repository is
   * in. If you do not specify a registry, the default public registry is assumed.
   */
  registryId?: string;
  /** The name of the repository to create or update the catalog data for. */
  repositoryName: string;
  catalogData: RepositoryCatalogDataInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRepositoryCatalogDataRequestSchema: Schema<PutRepositoryCatalogDataRequest> =
  s.object<PutRepositoryCatalogDataRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      catalogData: repositoryCatalogDataInputSchema,
    },
    { additionalProperties: s.json() },
  );
