import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cvssScoreDetailsSchema, type CvssScoreDetails } from "./cvss-score-details.js";

export type ScoreDetails = {
  cvss?: CvssScoreDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scoreDetailsSchema: Schema<ScoreDetails> = s.object<ScoreDetails>(
  {
    cvss: s.optional(s.lazy(() => cvssScoreDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
