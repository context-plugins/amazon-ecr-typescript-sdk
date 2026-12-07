import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAuthorizationTokenRequest = {
  /**
   * A list of Amazon Web Services account IDs that are associated with the registries for which to
   * get AuthorizationData objects. If you do not specify a registry, the default registry is
   * assumed.
   */
  registryIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAuthorizationTokenRequestSchema: Schema<GetAuthorizationTokenRequest> =
  s.object<GetAuthorizationTokenRequest>(
    {
      registryIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
