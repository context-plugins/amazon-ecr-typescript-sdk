import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enhancedImageScanFindingSchema,
  type EnhancedImageScanFinding,
} from "./enhanced-image-scan-finding.js";
import { imageScanFindingSchema, type ImageScanFinding } from "./image-scan-finding.js";

export type ImageScanFindings = {
  /** The time of the last completed image scan. */
  imageScanCompletedAt?: Date;
  /** The time when the vulnerability data was last scanned. */
  vulnerabilitySourceUpdatedAt?: Date;
  /** The image vulnerability counts, sorted by severity. */
  findingSeverityCounts?: Record<string, number>;
  /** The findings from the image scan. */
  findings?: ImageScanFinding[];
  /** Details about the enhanced scan findings from Amazon Inspector. */
  enhancedFindings?: EnhancedImageScanFinding[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageScanFindingsSchema: Schema<ImageScanFindings> = s.object<ImageScanFindings>(
  {
    imageScanCompletedAt: s.optional(s.dateTime()),
    vulnerabilitySourceUpdatedAt: s.optional(s.dateTime()),
    findingSeverityCounts: s.optional(s.record(s.string(), s.int())),
    findings: s.optional(s.array(s.lazy(() => imageScanFindingSchema))),
    enhancedFindings: s.optional(s.array(s.lazy(() => enhancedImageScanFindingSchema))),
  },
  { additionalProperties: s.json() },
);
