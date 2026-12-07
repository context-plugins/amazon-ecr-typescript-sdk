import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageScanFindingsSummary = {
  /** The time of the last completed image scan. */
  imageScanCompletedAt?: Date;
  /** The time when the vulnerability data was last scanned. */
  vulnerabilitySourceUpdatedAt?: Date;
  /** The image vulnerability counts, sorted by severity. */
  findingSeverityCounts?: Record<string, number>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageScanFindingsSummarySchema: Schema<ImageScanFindingsSummary> =
  s.object<ImageScanFindingsSummary>(
    {
      imageScanCompletedAt: s.optional(s.dateTime()),
      vulnerabilitySourceUpdatedAt: s.optional(s.dateTime()),
      findingSeverityCounts: s.optional(s.record(s.string(), s.int())),
    },
    { additionalProperties: s.json() },
  );
