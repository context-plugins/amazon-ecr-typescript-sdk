import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scanning type to set for the registry. When a registry scanning configuration is not defined,
 * by default the BASIC scan type is used. When basic scanning is used, you may specify filters to
 * determine which individual repositories, or all repositories, are scanned when new images are
 * pushed to those repositories. Alternatively, you can do manual scans of images with basic
 * scanning. When the ENHANCED scan type is set, Amazon Inspector provides automated vulnerability
 * scanning. You may choose between continuous scanning or scan on push and you may specify filters
 * to determine which individual
 */
export const ScanTypePutRegistryScanningConfigurationRequest = {
  Basic: "BASIC",
  Enhanced: "ENHANCED",
} as const;
export type ScanTypePutRegistryScanningConfigurationRequest =
  | (typeof ScanTypePutRegistryScanningConfigurationRequest)[keyof typeof ScanTypePutRegistryScanningConfigurationRequest]
  | (string & {});

export const scanTypePutRegistryScanningConfigurationRequestSchema: EnumSchema<ScanTypePutRegistryScanningConfigurationRequest> =
  s.enumOf<ScanTypePutRegistryScanningConfigurationRequest>(ScanTypePutRegistryScanningConfigurationRequest);
