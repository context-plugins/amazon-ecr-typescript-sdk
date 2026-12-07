import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The availability status of the image layer. */
export const LayerAvailability = {
  Available: "AVAILABLE",
  Unavailable: "UNAVAILABLE",
  Archived: "ARCHIVED",
} as const;
export type LayerAvailability = (typeof LayerAvailability)[keyof typeof LayerAvailability] | (string & {});

export const layerAvailabilitySchema: EnumSchema<LayerAvailability> =
  s.enumOf<LayerAvailability>(LayerAvailability);
