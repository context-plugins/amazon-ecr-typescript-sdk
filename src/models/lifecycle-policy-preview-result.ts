import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecyclePolicyRuleActionSchema,
  type LifecyclePolicyRuleAction,
} from "./lifecycle-policy-rule-action.js";
import { storageClassSchema, type StorageClass } from "./storage-class.js";

export type LifecyclePolicyPreviewResult = {
  /** The list of tags associated with this image. */
  imageTags?: string[];
  /** The sha256 digest of the image manifest. */
  imageDigest?: string;
  /**
   * The date and time, expressed in standard JavaScript date format, at which the current image was
   * pushed to the repository.
   */
  imagePushedAt?: Date;
  action?: LifecyclePolicyRuleAction;
  /** The priority of the applied rule. */
  appliedRulePriority?: number;
  /** The storage class of the image. */
  storageClass?: StorageClass;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyPreviewResultSchema: Schema<LifecyclePolicyPreviewResult> =
  s.object<LifecyclePolicyPreviewResult>(
    {
      imageTags: s.optional(s.array(s.string())),
      imageDigest: s.optional(s.string()),
      imagePushedAt: s.optional(s.dateTime()),
      action: s.optional(s.lazy(() => lifecyclePolicyRuleActionSchema)),
      appliedRulePriority: s.optional(s.int()),
      storageClass: s.optional(s.lazy(() => storageClassSchema)),
    },
    { additionalProperties: s.json() },
  );
