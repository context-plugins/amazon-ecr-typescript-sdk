import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { layerFailureSchema, type LayerFailure } from "./layer-failure.js";
import { layerSchema, type Layer } from "./layer.js";

export type BatchCheckLayerAvailabilityResponse = {
  /** A list of image layer objects corresponding to the image layer references in the request. */
  layers?: Layer[];
  /** Any failures associated with the call. */
  failures?: LayerFailure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCheckLayerAvailabilityResponseSchema: Schema<BatchCheckLayerAvailabilityResponse> =
  s.object<BatchCheckLayerAvailabilityResponse>(
    {
      layers: s.optional(s.array(s.lazy(() => layerSchema))),
      failures: s.optional(s.array(s.lazy(() => layerFailureSchema))),
    },
    { additionalProperties: s.json() },
  );
