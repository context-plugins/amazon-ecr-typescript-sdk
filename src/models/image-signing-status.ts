import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusImageSigningStatusSchema,
  type StatusImageSigningStatus,
} from "./status-image-signing-status.js";

export type ImageSigningStatus = {
  /** The ARN of the Amazon Web Services Signer signing profile used to sign the image. */
  signingProfileArn?: string;
  /** The failure code, which is only present if status is FAILED. */
  failureCode?: string;
  /**
   * A description of why signing the image failed. This field is only present if status is FAILED.
   */
  failureReason?: string;
  /**
   * The image's signing status. Possible values are: IN_PROGRESS - Signing is currently in
   * progress. COMPLETE - The signature was successfully generated. FAILED - Signing failed. See
   * failureCode and failureReason for details.
   */
  status?: StatusImageSigningStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageSigningStatusSchema: Schema<ImageSigningStatus> = s.object<ImageSigningStatus>(
  {
    signingProfileArn: s.optional(s.string()),
    failureCode: s.optional(s.string()),
    failureReason: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusImageSigningStatusSchema)),
  },
  { additionalProperties: s.json() },
);
