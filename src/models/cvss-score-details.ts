import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cvssScoreAdjustmentSchema, type CvssScoreAdjustment } from "./cvss-score-adjustment.js";

export type CvssScoreDetails = {
  /** An object that contains details about adjustment Amazon Inspector made to the CVSS score. */
  adjustments?: CvssScoreAdjustment[];
  /** The CVSS score. */
  score?: number;
  /** The source for the CVSS score. */
  scoreSource?: string;
  /** The vector for the CVSS score. */
  scoringVector?: string;
  /** The CVSS version used in scoring. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cvssScoreDetailsSchema: Schema<CvssScoreDetails> = s.object<CvssScoreDetails>(
  {
    adjustments: s.optional(s.array(s.lazy(() => cvssScoreAdjustmentSchema))),
    score: s.optional(s.float64()),
    scoreSource: s.optional(s.string()),
    scoringVector: s.optional(s.string()),
    version: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
