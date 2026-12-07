import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InitiateLayerUploadRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry to which you intend to upload
   * layers. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository to which you intend to upload layers. */
  repositoryName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const initiateLayerUploadRequestSchema: Schema<InitiateLayerUploadRequest> =
  s.object<InitiateLayerUploadRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
    },
    { additionalProperties: s.json() },
  );
