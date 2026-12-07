import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The tag status of the image. */
export const TagStatusLifecyclePolicyPreviewFilter = {
  Tagged: "TAGGED",
  Untagged: "UNTAGGED",
  Any: "ANY",
} as const;
export type TagStatusLifecyclePolicyPreviewFilter =
  | (typeof TagStatusLifecyclePolicyPreviewFilter)[keyof typeof TagStatusLifecyclePolicyPreviewFilter]
  | (string & {});

export const tagStatusLifecyclePolicyPreviewFilterSchema: EnumSchema<TagStatusLifecyclePolicyPreviewFilter> =
  s.enumOf<TagStatusLifecyclePolicyPreviewFilter>(TagStatusLifecyclePolicyPreviewFilter);
