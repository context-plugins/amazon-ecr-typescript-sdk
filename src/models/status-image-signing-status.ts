import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The image's signing status. Possible values are: IN_PROGRESS - Signing is currently in progress.
 * COMPLETE - The signature was successfully generated. FAILED - Signing failed. See failureCode and
 * failureReason for details.
 */
export const StatusImageSigningStatus = {
  InProgress: "IN_PROGRESS",
  Complete: "COMPLETE",
  Failed: "FAILED",
} as const;
export type StatusImageSigningStatus =
  | (typeof StatusImageSigningStatus)[keyof typeof StatusImageSigningStatus]
  | (string & {});

export const statusImageSigningStatusSchema: EnumSchema<StatusImageSigningStatus> =
  s.enumOf<StatusImageSigningStatus>(StatusImageSigningStatus);
