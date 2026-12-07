import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutRegistryCatalogDataRequest = {
  /**
   * The display name for a public registry. The display name is shown as the repository author in
   * the Amazon ECR Public Gallery. The registry display name is only publicly visible in the Amazon
   * ECR Public Gallery for verified accounts.
   */
  displayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRegistryCatalogDataRequestSchema: Schema<PutRegistryCatalogDataRequest> =
  s.object<PutRegistryCatalogDataRequest>(
    {
      displayName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
