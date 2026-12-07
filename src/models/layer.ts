import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { layerAvailabilitySchema, type LayerAvailability } from "./layer-availability.js";

export type Layer = {
  /** The sha256 digest of the image layer. */
  layerDigest?: string;
  /** The availability status of the image layer. */
  layerAvailability?: LayerAvailability;
  /** The size, in bytes, of the image layer. */
  layerSize?: number;
  /**
   * The media type of the layer, such as application/vnd.docker.image.rootfs.diff.tar.gzip or
   * application/vnd.oci.image.layer.v1.tar+gzip.
   */
  mediaType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const layerSchema: Schema<Layer> = s.object<Layer>(
  {
    layerDigest: s.optional(s.string()),
    layerAvailability: s.optional(s.lazy(() => layerAvailabilitySchema)),
    layerSize: s.optional(s.int()),
    mediaType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
