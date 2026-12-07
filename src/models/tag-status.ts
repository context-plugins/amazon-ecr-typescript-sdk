import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The tag status with which to filter your ListImages results. */
export const TagStatus = {
  Tagged: "TAGGED",
  Untagged: "UNTAGGED",
  Any: "ANY",
} as const;
export type TagStatus = (typeof TagStatus)[keyof typeof TagStatus] | (string & {});

export const tagStatusSchema: EnumSchema<TagStatus> = s.enumOf<TagStatus>(TagStatus);
