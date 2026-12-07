import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tagStatusLifecyclePolicyPreviewFilterSchema,
  type TagStatusLifecyclePolicyPreviewFilter,
} from "./tag-status-lifecycle-policy-preview-filter.js";

export type LifecyclePolicyPreviewFilter = {
  /** The tag status of the image. */
  tagStatus?: TagStatusLifecyclePolicyPreviewFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicyPreviewFilterSchema: Schema<LifecyclePolicyPreviewFilter> =
  s.object<LifecyclePolicyPreviewFilter>(
    {
      tagStatus: s.optional(s.lazy(() => tagStatusLifecyclePolicyPreviewFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
