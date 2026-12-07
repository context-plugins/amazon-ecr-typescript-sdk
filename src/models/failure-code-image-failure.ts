import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The code associated with the failure. */
export const FailureCodeImageFailure = {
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
export type FailureCodeImageFailure =
  | (typeof FailureCodeImageFailure)[keyof typeof FailureCodeImageFailure]
  | (string & {});

export const failureCodeImageFailureSchema: EnumSchema<FailureCodeImageFailure> =
  s.enumOf<FailureCodeImageFailure>(FailureCodeImageFailure);
