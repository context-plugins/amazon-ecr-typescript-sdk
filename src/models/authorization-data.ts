import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthorizationData = {
  /**
   * A base64-encoded string that contains authorization data for the specified Amazon ECR registry.
   * When the string is decoded, it is presented in the format user:password for private registry
   * authentication using docker login.
   */
  authorizationToken?: string;
  /**
   * The Unix time in seconds and milliseconds when the authorization token expires. Authorization
   * tokens are valid for 12 hours.
   */
  expiresAt?: Date;
  /**
   * The registry URL to use for this authorization token in a docker login command. The Amazon ECR
   * registry URL format is https://aws_account_id.dkr.ecr.region.amazonaws.com. For example,
   * https://012345678910.dkr.ecr.us-east-1.amazonaws.com..
   */
  proxyEndpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizationDataSchema: Schema<AuthorizationData> = s.object<AuthorizationData>(
  {
    authorizationToken: s.optional(s.string()),
    expiresAt: s.optional(s.dateTime()),
    proxyEndpoint: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
