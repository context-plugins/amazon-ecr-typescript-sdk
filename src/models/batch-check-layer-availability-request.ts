import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchCheckLayerAvailabilityRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the image layers
   * to check. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository that is associated with the image layers to check. */
  repositoryName: string;
  /** The digests of the image layers to check. */
  layerDigests: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCheckLayerAvailabilityRequestSchema: Schema<BatchCheckLayerAvailabilityRequest> =
  s.object<BatchCheckLayerAvailabilityRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      layerDigests: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
