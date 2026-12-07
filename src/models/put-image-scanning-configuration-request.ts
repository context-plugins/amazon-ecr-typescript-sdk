import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageScanningConfigurationSchema,
  type ImageScanningConfiguration,
} from "./image-scanning-configuration.js";

export type PutImageScanningConfigurationRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the repository in
   * which to update the image scanning configuration setting. If you do not specify a registry, the
   * default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository in which to update the image scanning configuration setting. */
  repositoryName: string;
  imageScanningConfiguration: ImageScanningConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putImageScanningConfigurationRequestSchema: Schema<PutImageScanningConfigurationRequest> =
  s.object<PutImageScanningConfigurationRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      imageScanningConfiguration: imageScanningConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
