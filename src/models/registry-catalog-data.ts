import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegistryCatalogData = {
  /**
   * The display name for a public registry. This appears on the Amazon ECR Public Gallery. Only
   * accounts that have the verified account badge can have a registry display name.
   */
  displayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registryCatalogDataSchema: Schema<RegistryCatalogData> = s.object<RegistryCatalogData>(
  {
    displayName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
