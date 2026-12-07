import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  packageVulnerabilityDetailsSchema,
  type PackageVulnerabilityDetails,
} from "./package-vulnerability-details.js";
import { remediationSchema, type Remediation } from "./remediation.js";
import { resourceSchema, type Resource } from "./resource.js";
import { scoreDetailsSchema, type ScoreDetails } from "./score-details.js";

export type EnhancedImageScanFinding = {
  /** The Amazon Web Services account ID associated with the image. */
  awsAccountId?: string;
  /** The description of the finding. */
  description?: string;
  /** The Amazon Resource Number (ARN) of the finding. */
  findingArn?: string;
  /** The date and time that the finding was first observed. */
  firstObservedAt?: Date;
  /** The date and time that the finding was last observed. */
  lastObservedAt?: Date;
  packageVulnerabilityDetails?: PackageVulnerabilityDetails;
  remediation?: Remediation;
  /** Contains information on the resources involved in a finding. */
  resources?: Resource[];
  /** The Amazon Inspector score given to the finding. */
  score?: number;
  scoreDetails?: ScoreDetails;
  /** The severity of the finding. */
  severity?: string;
  /** The status of the finding. */
  status?: string;
  /** The title of the finding. */
  title?: string;
  /** The type of the finding. */
  type?: string;
  /** The date and time the finding was last updated at. */
  updatedAt?: Date;
  /**
   * Details on whether a fix is available through a version update. This value can be YES, NO, or
   * PARTIAL. A PARTIAL fix means that some, but not all, of the packages identified in the finding
   * have fixes available through updated versions.
   */
  fixAvailable?: string;
  /** If a finding discovered in your environment has an exploit available. */
  exploitAvailable?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enhancedImageScanFindingSchema: Schema<EnhancedImageScanFinding> =
  s.object<EnhancedImageScanFinding>(
    {
      awsAccountId: s.optional(s.string()),
      description: s.optional(s.string()),
      findingArn: s.optional(s.string()),
      firstObservedAt: s.optional(s.dateTime()),
      lastObservedAt: s.optional(s.dateTime()),
      packageVulnerabilityDetails: s.optional(s.lazy(() => packageVulnerabilityDetailsSchema)),
      remediation: s.optional(s.lazy(() => remediationSchema)),
      resources: s.optional(s.array(s.lazy(() => resourceSchema))),
      score: s.optional(s.float64()),
      scoreDetails: s.optional(s.lazy(() => scoreDetailsSchema)),
      severity: s.optional(s.string()),
      status: s.optional(s.string()),
      title: s.optional(s.string()),
      type: s.optional(s.string()),
      updatedAt: s.optional(s.dateTime()),
      fixAvailable: s.optional(s.string()),
      exploitAvailable: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
