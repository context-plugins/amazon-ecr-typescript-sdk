import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutRegistryPolicyRequest = {
  /**
   * The JSON policy text to apply to your registry. The policy text follows the same format as IAM
   * policy text. For more information, see Registry permissions in the Amazon Elastic Container
   * Registry User Guide.
   */
  policyText: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRegistryPolicyRequestSchema: Schema<PutRegistryPolicyRequest> =
  s.object<PutRegistryPolicyRequest>(
    {
      policyText: s.string(),
    },
    { additionalProperties: s.json() },
  );
