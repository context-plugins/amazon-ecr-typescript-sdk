import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signingRuleSchema, type SigningRule } from "./signing-rule.js";

export type SigningConfiguration = {
  /**
   * A list of signing rules. Each rule defines a signing profile and optional repository filters
   * that determine which images are automatically signed. Maximum of 10 rules.
   */
  rules: SigningRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signingConfigurationSchema: Schema<SigningConfiguration> = s.object<SigningConfiguration>(
  {
    rules: s.array(s.lazy(() => signingRuleSchema)),
  },
  { additionalProperties: s.json() },
);
