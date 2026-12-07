import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusImageScanStatusSchema, type StatusImageScanStatus } from "./status-image-scan-status.js";

export type ImageScanStatus = {
  /** The current state of an image scan. */
  status?: StatusImageScanStatus;
  /** The description of the image scan status. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageScanStatusSchema: Schema<ImageScanStatus> = s.object<ImageScanStatus>(
  {
    status: s.optional(s.lazy(() => statusImageScanStatusSchema)),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
