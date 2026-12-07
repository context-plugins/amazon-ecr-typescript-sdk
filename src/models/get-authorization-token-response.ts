import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizationDataSchema, type AuthorizationData } from "./authorization-data.js";

export type GetAuthorizationTokenResponse = {
  /**
   * A list of authorization token data objects that correspond to the registryIds values in the
   * request. The size of the authorization token returned by Amazon ECR is not fixed. We recommend
   * that you don't make assumptions about the maximum size.
   */
  authorizationData?: AuthorizationData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAuthorizationTokenResponseSchema: Schema<GetAuthorizationTokenResponse> =
  s.object<GetAuthorizationTokenResponse>(
    {
      authorizationData: s.optional(s.array(s.lazy(() => authorizationDataSchema))),
    },
    { additionalProperties: s.json() },
  );
