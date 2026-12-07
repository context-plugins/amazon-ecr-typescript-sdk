import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signingRepositoryFilterSchema, type SigningRepositoryFilter } from "./signing-repository-filter.js";

export type SigningRule = {
  /**
   * The ARN of the Amazon Web Services Signer signing profile to use for signing images that match
   * this rule. For more information about signing profiles, see Signing profiles in the Amazon Web
   * Services Signer Developer Guide.
   */
  signingProfileArn: string;
  /**
   * A list of repository filters that determine which repositories have their images signed on
   * push. If no filters are specified, all images pushed to the registry are signed using the
   * rule's signing profile. Maximum of 100 filters per rule.
   */
  repositoryFilters?: SigningRepositoryFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signingRuleSchema: Schema<SigningRule> = s.object<SigningRule>(
  {
    signingProfileArn: s.string(),
    repositoryFilters: s.optional(s.array(s.lazy(() => signingRepositoryFilterSchema))),
  },
  { additionalProperties: s.json() },
);
