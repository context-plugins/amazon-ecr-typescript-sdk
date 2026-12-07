import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status used to filter the returned results. Each result has a status of COMPLETE or FAILED.
 * If you omit this parameter, results with both statuses are returned.
 */
export const ResultStatusFilter = {
  Complete: "COMPLETE",
  Failed: "FAILED",
} as const;
export type ResultStatusFilter = (typeof ResultStatusFilter)[keyof typeof ResultStatusFilter] | (string & {});

export const resultStatusFilterSchema: EnumSchema<ResultStatusFilter> =
  s.enumOf<ResultStatusFilter>(ResultStatusFilter);
