import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of scanning configured for the registry. */
export const ScanType = {
  Basic: "BASIC",
  Enhanced: "ENHANCED",
} as const;
export type ScanType = (typeof ScanType)[keyof typeof ScanType] | (string & {});

export const scanTypeSchema: EnumSchema<ScanType> = s.enumOf<ScanType>(ScanType);
