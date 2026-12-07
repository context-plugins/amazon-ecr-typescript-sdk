import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of an image scan. */
export const StatusImageScanStatus = {
  InProgress: "IN_PROGRESS",
  Complete: "COMPLETE",
  Failed: "FAILED",
  UnsupportedImage: "UNSUPPORTED_IMAGE",
  Active: "ACTIVE",
  Pending: "PENDING",
  ScanEligibilityExpired: "SCAN_ELIGIBILITY_EXPIRED",
  FindingsUnavailable: "FINDINGS_UNAVAILABLE",
  LimitExceeded: "LIMIT_EXCEEDED",
  ImageArchived: "IMAGE_ARCHIVED",
} as const;
export type StatusImageScanStatus =
  | (typeof StatusImageScanStatus)[keyof typeof StatusImageScanStatus]
  | (string & {});

export const statusImageScanStatusSchema: EnumSchema<StatusImageScanStatus> =
  s.enumOf<StatusImageScanStatus>(StatusImageScanStatus);
