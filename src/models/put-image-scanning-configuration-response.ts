import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageScanningConfigurationSchema,
  type ImageScanningConfiguration,
} from "./image-scanning-configuration.js";

export type PutImageScanningConfigurationResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  /** The repository name associated with the request. */
  repositoryName?: string;
  imageScanningConfiguration?: ImageScanningConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putImageScanningConfigurationResponseSchema: Schema<PutImageScanningConfigurationResponse> =
  s.object<PutImageScanningConfigurationResponse>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.optional(s.string()),
      imageScanningConfiguration: s.optional(s.lazy(() => imageScanningConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
