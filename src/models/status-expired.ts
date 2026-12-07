import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the lifecycle policy preview request. */
export const StatusExpired = {
  InProgress: "IN_PROGRESS",
  Complete: "COMPLETE",
  Expired: "EXPIRED",
  Failed: "FAILED",
} as const;
export type StatusExpired = (typeof StatusExpired)[keyof typeof StatusExpired] | (string & {});

export const statusExpiredSchema: EnumSchema<StatusExpired> = s.enumOf<StatusExpired>(StatusExpired);
