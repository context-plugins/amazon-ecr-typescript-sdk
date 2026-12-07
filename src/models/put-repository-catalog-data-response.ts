import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { repositoryCatalogDataSchema, type RepositoryCatalogData } from "./repository-catalog-data.js";

export type PutRepositoryCatalogDataResponse = {
  catalogData?: RepositoryCatalogData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRepositoryCatalogDataResponseSchema: Schema<PutRepositoryCatalogDataResponse> =
  s.object<PutRepositoryCatalogDataResponse>(
    {
      catalogData: s.optional(s.lazy(() => repositoryCatalogDataSchema)),
    },
    { additionalProperties: s.json() },
  );
