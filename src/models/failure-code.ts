import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The code associated with the failure. */
export const FailureCode = {
  InvalidImageDigest: "InvalidImageDigest",
  InvalidImageTag: "InvalidImageTag",
  ImageTagDoesNotMatchDigest: "ImageTagDoesNotMatchDigest",
  ImageNotFound: "ImageNotFound",
  MissingDigestAndTag: "MissingDigestAndTag",
  ImageReferencedByManifestList: "ImageReferencedByManifestList",
  KmsError: "KmsError",
  UpstreamAccessDenied: "UpstreamAccessDenied",
  UpstreamTooManyRequests: "UpstreamTooManyRequests",
  UpstreamUnavailable: "UpstreamUnavailable",
  ImageInaccessible: "ImageInaccessible",
} as const;
export type FailureCode = (typeof FailureCode)[keyof typeof FailureCode] | (string & {});

export const failureCodeSchema: EnumSchema<FailureCode> = s.enumOf<FailureCode>(FailureCode);
