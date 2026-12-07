import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetStorageClassSchema, type TargetStorageClass } from "./target-storage-class.js";
import { typeSchema, type Type } from "./type.js";

export type LifecyclePolicyRuleAction = {
  /** The type of action to be taken. */
  type?: Type;
  /** The target storage class for the action. This is only present when the type is TRANSITION. */
  targetStorageClass?: TargetStorageClass;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyRuleActionSchema: Schema<LifecyclePolicyRuleAction> =
  s.object<LifecyclePolicyRuleAction>(
    {
      type: s.optional(s.lazy(() => typeSchema)),
      targetStorageClass: s.optional(s.lazy(() => targetStorageClassSchema)),
    },
    { additionalProperties: s.json() },
  );
