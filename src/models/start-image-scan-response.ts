import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";
import { imageScanStatusSchema, type ImageScanStatus } from "./image-scan-status.js";

export type StartImageScanResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The repository name associated with the request. */
  repositoryName?: string;
  imageId?: ImageIdentifier;
  imageScanStatus?: ImageScanStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startImageScanResponseSchema: Schema<StartImageScanResponse> = s.object<StartImageScanResponse>(
  {
    registryId: s.optional(s.string()),
    repositoryName: s.optional(s.string()),
    imageId: s.optional(s.lazy(() => imageIdentifierSchema)),
    imageScanStatus: s.optional(s.lazy(() => imageScanStatusSchema)),
  },
  { additionalProperties: s.json() },
);
