import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageScanningConfiguration = {
  /**
   * The setting that determines whether images are scanned after being pushed to a repository. If
   * set to true, images will be scanned after being pushed. If this parameter is not specified, it
   * will default to false and images will not be scanned unless a scan is manually started with the
   * API_StartImageScan API.
   */
  scanOnPush?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageScanningConfigurationSchema: Schema<ImageScanningConfiguration> =
  s.object<ImageScanningConfiguration>(
    {
      scanOnPush: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
