import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { repositoryCatalogDataSchema, type RepositoryCatalogData } from "./repository-catalog-data.js";

export type GetRepositoryCatalogDataResponse = {
  catalogData?: RepositoryCatalogData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRepositoryCatalogDataResponseSchema: Schema<GetRepositoryCatalogDataResponse> =
  s.object<GetRepositoryCatalogDataResponse>(
    {
      catalogData: s.optional(s.lazy(() => repositoryCatalogDataSchema)),
    },
    { additionalProperties: s.json() },
  );
