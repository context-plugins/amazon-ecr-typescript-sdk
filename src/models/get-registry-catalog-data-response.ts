import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { registryCatalogDataSchema, type RegistryCatalogData } from "./registry-catalog-data.js";

export type GetRegistryCatalogDataResponse = {
  registryCatalogData: RegistryCatalogData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRegistryCatalogDataResponseSchema: Schema<GetRegistryCatalogDataResponse> =
  s.object<GetRegistryCatalogDataResponse>(
    {
      registryCatalogData: registryCatalogDataSchema,
    },
    { additionalProperties: s.json() },
  );
