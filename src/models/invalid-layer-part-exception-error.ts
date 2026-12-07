import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidLayerPartExceptionError = {
  /** The registry ID associated with the exception. */
  registryId?: string;
  /** The repository name associated with the exception. */
  repositoryName?: string;
  /** The upload ID associated with the exception. */
  uploadId?: string;
  /**
   * The last valid byte received from the layer part upload that is associated with the exception.
   */
  lastValidByteReceived?: number;
  /** The error message associated with the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidLayerPartExceptionErrorSchema: Schema<InvalidLayerPartExceptionError> =
  s.object<InvalidLayerPartExceptionError>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.optional(s.string()),
      uploadId: s.optional(s.string()),
      lastValidByteReceived: s.optional(s.int()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
